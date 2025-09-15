import { BadRequestException } from "../common/helpers/error.helper.js";
import prisma from "../common/prisma/init.prisma.js";
import { v2 as cloudinary } from 'cloudinary';

export const userService = {
    create: async function (req) {
        return `This action create`;
    },

    findAll: async function (req) {
        return `This action returns all user`;
    },

    findOne: async function (req) {
        return `This action returns a id: ${req.params.id} user`;
    },

    update: async function (req) {
        return `This action updates a id: ${req.params.id} user`;
    },

    remove: async function (req) {
        return `This action removes a id: ${req.params.id} user`;
    },
    uploadLocal: async function (req) {
        console.log({ file: req.file });
        const file = req.file;

        if (!file) throw new BadRequestException("vui long gui anh thong qua from data")

        const userId = req.user.user_id

        await prisma.users.update({
            where: {
                user_id: Number(userId)
            },
            data: {
                avatar: file.filename
            }
        });


        return {
            folder: "images",
            filename: file.filename,
            imgUrl: file.path
        };
    },
    uploadCloud: async function (req) {
        console.log({ file: req.file });
        const file = req.file;

        if (!file) throw new BadRequestException("vui long gui anh thong qua from data")

        const userId = req.user.user_id

        cloudinary.config({
            cloud_name: 'doi8u1atp',
            api_key: '578316273641252',
            api_secret: 'wPcKu2_LfhtbCZC6UKZnaWNTKZk' // Click 'View API Keys' above to copy your API secret
        });

        const uploadResult = await new Promise((resolve) => {
            cloudinary.uploader
                .upload_stream(
                    { folder: "images" },
                    (error, uploadResult) => { return resolve(uploadResult); })
                .end(file.buffer);
        });   

        await prisma.users.update({
            where: {
                user_id: Number(userId)
            },
            data: {
                avatar: uploadResult.secure_url
            }
        });


        return {
            folder: "images",
            filename: file.filename,
            imgUrl: uploadResult.secure_url
        };
    }
};