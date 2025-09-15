import { responseSuccess } from "../common/helpers/response.helper.js";
import carService from "../services/car.service.js";


const carController = {
    carList: async (req, res, next) => {
        try {
            const cars = await carService.carList(req, res, next);
            const resData = responseSuccess(cars, 'Get list car success', 200)
            res.status(resData.code).json(resData);
        } catch (error) {
            next(error)
        }

    }
}

export default carController