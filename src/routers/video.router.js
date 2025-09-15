import express from 'express';
import videoController from '../controllers/video.controller.js';
import { protect } from '../common/middleware/protect.middleware.js';
import checkPermission from '../common/middleware/checkPermission.middleware.js';


const videoRouter = express.Router();



videoRouter.get('/video-list', protect, checkPermission, videoController.videoList)
videoRouter.get('/video-detail/:id', protect, checkPermission, videoController.videoDetail)

export default videoRouter