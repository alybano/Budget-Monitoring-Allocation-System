import prisma from "../config/prisma.js";

export const createRole = async (data) => {

    if (!data.role_name || data.role_name.trim() === "") {
        throw new Error("Role name is required.");
    }

    const existing = await prisma.roles.findUnique({

        where: {
            role_name: data.role_name
        }

    });

    if (existing) {
        throw new Error("Role already exists.");
    }

    const role = await prisma.roles.create({

        data: {
            role_name: data.role_name,
            description: data.description
        }

    });

    return role;

};

export const getAllRoles = async () => {

    const roles = await prisma.roles.findMany({

        include: {
            users: true
        },

        orderBy: {
            role_id: "asc"
        }

    });

    return roles;

};

export const getRoleById = async (id) => {

    const role = await prisma.roles.findUnique({

        where: {
            role_id: Number(id)
        },

        include: {
            users: true
        }

    });

    if (!role) {
        throw new Error("Role not found.");
    }

    return role;

};

export const updateRole = async (id, data) => {

    if (!data.role_name || data.role_name.trim() === "") {
        throw new Error("Role name is required.");
    }

    const existing = await prisma.roles.findUnique({

        where: {
            role_id: Number(id)
        }

    });

    if (!existing) {
        throw new Error("Role not found.");
    }

    const duplicate = await prisma.roles.findFirst({

        where: {
            role_name: data.role_name,
            NOT: {
                role_id: Number(id)
            }
        }

    });

    if (duplicate) {
        throw new Error("Role already exists.");
    }

    const updated = await prisma.roles.update({

        where: {
            role_id: Number(id)
        },

        data: {
            role_name: data.role_name,
            description: data.description
        }

    });

    return updated;

};

export const deleteRole = async (id) => {

    const existing = await prisma.roles.findUnique({

        where: {
            role_id: Number(id)
        }

    });

    if (!existing) {
        throw new Error("Role not found.");
    }

    await prisma.roles.delete({

        where: {
            role_id: Number(id)
        }

    });

    return true;

};