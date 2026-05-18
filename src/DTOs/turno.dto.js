const { z } = require('zod');

const createTurnoSchema = {
    body: z.object({
        fecha: z.coerce.date(),
        horaInicio: z.coerce.date(),
        horaFin: z.coerce.date(),
        pacienteId: z.number().int().positive(),
        kinesiologoId: z.number().int().positive()
    })
};

const updateTurnoSchema = {
    body: z.object({
        fecha: z.coerce.date().optional(),
        horaInicio: z.coerce.date().optional(),
        horaFin: z.coerce.date().optional(),
        estado: z.enum(['LIBRE', 'ASIGNADO', 'CANCELADO', 'COMPLETADO']).optional(),
        pacienteId: z.number().int().positive().optional(),
        kinesiologoId: z.number().int().positive().optional()
    })
};

const getTurnosByFechaSchema = {
    params: z.object({
        // Usamos [0-9] en vez de \d. ¡Santo remedio!
        fecha: z.string().trim().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/, 'El formato debe ser YYYY-MM-DD')
    })
};

const getTurnosByParamsSchema = {
    params: z.object({
        id: z.coerce.number().int().positive().optional(),
        pacienteId: z.coerce.number().int().positive().optional()
    })
};

module.exports = {
    createTurnoSchema,
    updateTurnoSchema,
    getTurnosByFechaSchema,
    getTurnosByParamsSchema
};
