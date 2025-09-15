import { BadRequestException } from "../helpers/error.helper.js"
import prisma from "../prisma/init.prisma.js"

const checkPermission = async (req, res, next) => {
    try {
        const { user, method } = req
        const role_id = user.role_id
        const baseUrl = req.baseUrl
        const routePath = req.route.path
        const fullPath = baseUrl + routePath
        
        if (role_id === 1) return next()


        const permission = await prisma.permissions.findFirst({
            where: {
                endpoint: fullPath,
                method
            }
        })

        const rolePermissions = await prisma.role_permissions.findFirst({
            where:{
                permission_id:permission.permission_id,
                role_id,
                is_active:true
            }
        })

        if(!rolePermissions) throw new BadRequestException('bạn không đủ quyển sử dụng tài nguyên')

        next();
    } catch (error) {
        next(error);
    }
}

export default checkPermission