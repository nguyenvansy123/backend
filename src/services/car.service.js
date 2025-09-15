import { BadRequestException } from "../common/helpers/error.helper.js";
import models from "../common/sequelize/init.sequelize.js";

const carService = {
    carList: async (req, res, next) => {

        // lỗi kiểm soát được
        const passNguoiDungGuiLen = 123
        const passLayTrongDb = 1235

        // if (passNguoiDungGuiLen !== passLayTrongDb) {
        //     const kkk = new BadRequestException(`Mật khẩu không chính xác`)
        //     console.log(kkk);
        //     throw kkk
        // }

        // lỗi không kiểm soát được
        // console.log(abc);

        const { page } = req.query;
        console.log(page);

        const _cars = await models.cars.findAll({ raw: true });


        return _cars;
    }
}

export default carService