import prisma from "../common/prisma/init.prisma.js";

export const roleService = {
    create: async function (req) {
        return `This action create`;
    },

    findAll: async function (req) {
        let { page, pageSize, search } = req.query

        page = +page > 0 ? +page : 1;
        pageSize = +pageSize > 0 ? +pageSize : 1;
        search = search || ``;

        const skip = (page - 1) * pageSize;
        const totalItem = await prisma.videos.count()
        const totlaPage = Math.ceil(totalItem / pageSize)

        const whereSearch = search.trim() === '' ? {} : { name: { contains: search } }

        const where = { ...whereSearch }

        const roles = await prisma.roles.findMany({
            take: parseInt(pageSize),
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
            totalItem: await prisma.roles.count(),
            items: roles || []
        }
    },

    findOne: async function (req) {
        const { id } = req.params;

        const role = await prisma.roles.findUnique({
            where: {
                role_id: +id
            }
        })

        return role;
    },

    update: async function (req) {
        return `This action updates a id: ${req.params.id} role`;
    },

    remove: async function (req) {
        return `This action removes a id: ${req.params.id} role`;
    },

    togglePermission: async (req) => {
        const { role_id, permission_id } = req.body;
        console.log({ role_id, permission_id });

        let rolePermissionExist = await prisma.role_permissions.findFirst({
            where: { role_id, permission_id }
        })

        if (rolePermissionExist) {
            rolePermissionExist = await prisma.role_permissions.update({
                where: {
                    role_permissions_id: rolePermissionExist.role_permissions_id
                },
                data: {
                    is_active: !rolePermissionExist.is_active
                }
            })
            console.log(rolePermissionExist.is_active);

        } else {
            rolePermissionExist = await prisma.role_permissions.create({
                data: {
                    role_id,
                    permission_id,
                    is_active: true
                }
            })
        }

        return rolePermissionExist
    }
};