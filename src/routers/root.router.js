import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from '../common/swagger/init.swagger.js';
import authRouter from './auth.router.js';
import carRouter from './car.router.js';
import chatRouter from './chat.router.js';
import permissionRouter from './permission.router.js';
import roleRouter from './role.router.js';
import userRouter from './user.router.js';
import videoRouter from './video.router.js';


const rootRouter = express.Router();

rootRouter.use('/api-docs', swaggerUi.serve);
rootRouter.get('/api-docs', (req, res) => {

    const newUrl = `${req.protocol}://${req.get('host')}`
    const isUrl = swaggerDocument.servers.find((item) => item.url === newUrl)
    console.log(isUrl);
    if (!isUrl) {
        swaggerDocument.servers.unshift({
            url:newUrl,
            description:"server dang online"
        });
    }
    // swaggerDocument.servers.unshift()

    swaggerUi.setup(swaggerDocument, { swaggerOptions: { persistAuthorization: true } })(req, res)
});

rootRouter.get(`/`, (req, res, next) => {
    console.log(`html `);

    res.json('hello world')

})


rootRouter.use('/video', videoRouter);
rootRouter.use('/car', carRouter);
rootRouter.use('/auth', authRouter);
rootRouter.use('/role', roleRouter);
rootRouter.use('/permission', permissionRouter);
rootRouter.use('/chat', chatRouter);
rootRouter.use("/user", userRouter)

export default rootRouter