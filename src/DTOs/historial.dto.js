const { z } = require('zod');

const createHistorialSchema = {
    body: z.object({
        descripcion: z.string().min(1, 'La descripción es obligatoria'),
        tratamiento: z.string().min(1, 'El tratamiento es obligatorio'),
        fecha: z.coerce.date(),
        pacienteId: z.number().int().positive()
    })
};

const updateHistorialSchema = {
    body: z.object({
        descripcion: z.string().min(1).optional(),
        tratamiento: z.string().min(1).optional(),
    })
};

const getHistorialByIdSchema = {
    params: z.object({
        id: z.coerce.number().int().positive()
    })
};

const getHistorialesPacienteSchema = {
    params: z.object({
        pacienteId: z.coerce.number().int().positive()
    })
};

module.exports = {
    createHistorialSchema,
    updateHistorialSchema,
    getHistorialByIdSchema,
    getHistorialesPacienteSchema
};
