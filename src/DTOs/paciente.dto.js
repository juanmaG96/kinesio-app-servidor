const { z } = require('zod');

const createPacienteSchema = {
    body: z.object({
        dni: z.coerce.bigint({ required_error: 'DNI es obligatorio' }),
        nombre: z.string().min(1, 'El nombre es obligatorio'),
        apellido: z.string().min(1, 'El apellido es obligatorio'),
        celular: z.coerce.bigint({ required_error: 'Celular es obligatorio' }),
        obraSocial: z.string().optional().nullable()
    })
};

const updatePacienteSchema = {
    body: z.object({
        nombre: z.string().min(1).optional(),
        apellido: z.string().min(1).optional(),
        celular: z.coerce.bigint().optional(),
        obraSocial: z.string().optional().nullable()
    })
};

const getPacienteByIdSchema = {
    params: z.object({
        id: z.coerce.number().int().positive()
    })
};

const getPacienteByDniSchema = {
    params: z.object({
        dni: z.coerce.bigint()
    })
};

module.exports = {
    createPacienteSchema,
    updatePacienteSchema,
    getPacienteByIdSchema,
    getPacienteByDniSchema
};
