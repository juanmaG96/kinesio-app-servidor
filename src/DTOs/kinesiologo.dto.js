const { z } = require('zod');

const createKinesiologoSchema = {
    body: z.object({
        dni: z.coerce.bigint(),
        nombre: z.string().min(1),
        apellido: z.string().min(1),
        mail: z.string().email(),
        contraseña: z.string().min(6)
    })
};

const updateKinesiologoSchema = {
    body: z.object({
        nombre: z.string().min(1).optional(),
        apellido: z.string().min(1).optional(),
        mail: z.string().email().optional(),
        contraseña: z.string().min(6).optional()
    })
};

const getKinesiologoByIdSchema = {
    params: z.object({
        id: z.coerce.number().int().positive()
    })
};

module.exports = {
    createKinesiologoSchema,
    updateKinesiologoSchema,
    getKinesiologoByIdSchema
};
