import initModels from '../../models/init-models.js';
import { Sequelize } from 'sequelize';
import { DATABASE_URL } from '../constant/app.contant.js';

export const sequelize = new Sequelize(DATABASE_URL, { logging: false })
const models = initModels(sequelize)

// kiểm tra kết nối csdl
sequelize.authenticate()
    .then(() => { console.log('kết nối với db thành công'); })
    .catch(() => { console.log('kết nối với db không thành công'); })


export default models
