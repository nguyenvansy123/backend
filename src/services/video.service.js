import { BadRequestException } from "../common/helpers/error.helper.js";
import prisma from "../common/prisma/init.prisma.js"


// const prisma = new PrismaClient()

const videoService = {
    videoList: async (req) => {
        let { page, pageSize, type_id, search } = req.query

        page = +page > 0 ? +page : 1;
        pageSize = +pageSize > 0 ? +pageSize : 10;
        type_id = +type_id > 0 ? +type_id : 0;
        search = search || ``;

        const skip = (page - 1) * pageSize;
        const totalItem = await prisma.videos.count()
        const totlaPage = Math.ceil(totalItem / pageSize)


        const whereTypeId = type_id === 0 ? {} : { type_id: type_id };
        const whereSearch = search.trim() === '' ? {} : { video_name: { contains: search } }

        const where = { ...whereTypeId, ...whereSearch }

        const videos = await prisma.videos.findMany({
            take: pageSize,
            skip: skip,

            orderBy: {
                created_at: 'desc',
            },
            where: where
        })


        return {
            page,
            pageSize,
            totlaPage: totlaPage,
            totalItem: await prisma.videos.count(),
            items: videos || []
        }
    },
    videoDetail: async (req) => {
        const { id } = req.params
        if (!id) throw new BadRequestException('vui lòng cung cấp id của video 123')

        const video = await prisma.videos.findUnique({
            where: {
                video_id: +id
            }
        })
        return video
    }
}

export default videoService