import { ACCESS_TOKEN_EXPIRED, ACCESS_TOKEN_SECRET, REFRESH_TOKEN_EXPIRED, REFRESH_TOKEN_SECRET } from "../common/constant/app.contant.js";
import getInfoData from "../common/getData.js";
import { BadRequestException, UnauthorizationException } from "../common/helpers/error.helper.js";
import prisma from "../common/prisma/init.prisma.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import sendMail from "../common/nodemailer/send-mail.nodemailer.js";


const authService = {
    register: async (req, res, next) => {
        const { full_name, email, pass_word } = req.body
        console.log({ full_name, email, pass_word });

        const userExist = await prisma.users.findFirst({
            where: { email }
        })
        console.log(userExist);

        if (userExist) {
            throw new BadRequestException('Email đã tồn tại')
        }

        const passHash = bcrypt.hashSync(pass_word, 10);


        const userNew = await prisma.users.create({
            data: {
                full_name,
                email,
                pass_word: passHash
            }
        })

        const data = getInfoData({ fileds: ['full_name', 'email'], object: userNew })

        // xoá password khi trả về
        delete userNew.pass_word;


        // gửi email chào mừng
        // 1 - tốc độ: đăng ký nhanh và không cần đợi quá trình xử lys email
        // 2 - chắc chắn
        sendMail(email).catch((err) => {
            console.log(`Lỗi gửi email: `, err);
        });

        return data

    },
    login: async (req, res, next) => {
        const { email, pass_word } = req.body


        const userExists = await prisma.users.findFirst({
            where: { email }
        })

        if (!userExists) {
            throw new BadRequestException('Email không đúng')
        }

        if (!userExists.pass_word) {
            if (userExists.face_app_id) {
                throw new BadRequestException(`Vui lòng đăng nhập bằng facebook, để tạo mật khẩu mới`);
            }
            if (userExists.goole_id) {
                throw new BadRequestException(`Vui lòng đăng nhập bằng google, để tạo mật khẩu mới`);
            }
            throw new BadRequestException(`Không hợp lệ, vui lòng liện hệ chăm sóc khách`);
        }

        const isPassword = bcrypt.compareSync(pass_word, userExists.pass_word)

        if (!isPassword) {
            throw new BadRequestException('Mật khẩu không đúng')
        }

        const tokens = authService.createToken(userExists.user_id);

        return tokens;
    },
    facebookLogin: async (req, res, next) => {
        const { name, email, id, picture } = req.body;
        const avatar = picture.data.url;
        console.log(avatar);

        let userExist = await prisma.users.findFirst({
            where: { email }
        })

        if (!userExist) {
            userExist = await prisma.users.create({
                data: {
                    full_name: name,
                    email,
                    avatar,
                    face_app_id: id
                }
            })
        }
        console.log(userExist);

        const tokens = authService.createToken(userExist.user_id);

        return tokens;
    },
    createToken: (userId) => {
        if (!userId) throw new BadRequestException(`Không có userId để tạo token`);

        const accessToken = jwt.sign({ userId }, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRED });

        const refreshToken = jwt.sign({ userId }, REFRESH_TOKEN_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRED });

        return { accessToken, refreshToken };
    },
    refreshToken: async (req) => {
        const refreshToken = req.headers.authorization?.split(" ")[1];
        if (!refreshToken) throw new UnauthorizationException('Token không tồn tại')

        console.log(req.headers['x-access-token']);

        const accessToken = req.headers['x-access-token']
        if (!accessToken) throw new UnauthorizationException('Token không tồn tại')

        const decodeRefreshToken = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
        const decodeAccessToken = jwt.verify(accessToken, ACCESS_TOKEN_SECRET, { ignoreExpiration: true });

        console.log({ decodeAccessToken, decodeRefreshToken });

        if (decodeAccessToken.userId !== decodeRefreshToken.userId) throw new UnauthorizationException('Cặp token không hợp lệ')

        const userExist = await prisma.users.findUnique({
            where: {
                user_id: decodeRefreshToken.userId
            }
        })

        if (!userExist) throw new UnauthorizationException('User không tồn tại')

        const tokens = authService.createToken(userExist.user_id);

        return tokens;
    },
    getInfo: async (req) => {
        delete req.user.pass_word       
        return req.user;
    }

}

export default authService