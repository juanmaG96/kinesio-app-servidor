const prisma = require('../Config/db');
const { TipoEstado } = require('@prisma/client');

class TurnoService {
    static async getTurnos() {
        return await prisma.turno.findMany({
            include: {
                paciente: true,
                kinesiologo: true
            },
            orderBy: {
                horaInicio: 'asc'
            },
        });
    }

    static async getTurnosByFecha(fechaString) {
        const inicioDelDia = new Date(fechaString);
        inicioDelDia.setUTCHours(0, 0, 0, 0);

        const finDelDia = new Date(fechaString);
        finDelDia.setUTCHours(23, 59, 59, 999);

        return await prisma.turno.findMany({
            where: {
                fecha: {
                    gte: inicioDelDia,
                    lte: finDelDia,
                }
            },
            include: {
                paciente: true,
                kinesiologo: true
            },
            orderBy: {
                horaInicio: 'asc'
            }
        });
    }

    static async getTurnoById(id) {
        return await prisma.turno.findUnique({
            where: { id },
        });
    }

    static async getTurnosByPacienteId(pacienteId) {
        return await prisma.turno.findMany({
            where: { pacienteId },
            include: {
                kinesiologo: {
                    select: { nombre: true, apellido: true }
                }
            },
            orderBy: {
                horaInicio: 'desc'
            }
        });
    }

    static async createTurno(data) {
        const { fecha, horaInicio, horaFin, pacienteId, kinesiologoId } = data;

        const paciente = await prisma.paciente.findUnique({
            where: { id: pacienteId }
        });
        if (!paciente) {
            const error = new Error(`El paciente con id ${pacienteId} no fue encontrado.`);
            error.status = 404;
            throw error;
        }

        const kinesiologo = await prisma.kinesiologo.findUnique({
            where: { id: kinesiologoId }
        });
        if (!kinesiologo) {
            const error = new Error(`El kinesiólogo con id ${kinesiologoId} no fue encontrado.`);
            error.status = 404;
            throw error;
        }

        return await prisma.turno.create({
            data: {
                estado: TipoEstado.ASIGNADO,
                fecha: new Date(fecha),
                horaInicio: new Date(horaInicio),
                horaFin: new Date(horaFin),
                pacienteId,
                kinesiologoId
            }
        });
    }

    static async updateTurno(id, data) {
        const { fecha, horaInicio, horaFin, estado, pacienteId, kinesiologoId } = data;
        return await prisma.turno.update({
            where: { id },
            data: {
                fecha: fecha ? new Date(fecha) : undefined,
                horaInicio: horaInicio ? new Date(horaInicio) : undefined,
                horaFin: horaFin ? new Date(horaFin) : undefined,
                estado: TipoEstado[estado] ? TipoEstado[estado] : undefined,
                pacienteId,
                kinesiologoId
            }
        });
    }

    static async cancelarTurnoById(id) {
        return await prisma.turno.update({
            where: { id },
            data: { estado: 'CANCELADO' },
            include: {
                kinesiologo: {
                    select: { nombre: true, apellido: true }
                }
            }
        });
    }

    static async deleteTurnoById(id) {
        return await prisma.turno.delete({
            where: { id },
        });
    }

    static async deleteTurnosLibresByFecha(fechaString) {
        const inicioDelDia = new Date(fechaString);
        inicioDelDia.setUTCHours(0, 0, 0, 0);

        const finDelDia = new Date(fechaString);
        finDelDia.setUTCHours(23, 59, 59, 999);

        const resultadoDelete = await prisma.turno.deleteMany({
            where: {
                fecha: { gte: inicioDelDia, lte: finDelDia },
                estado: TipoEstado.LIBRE,
            }
        });

        if (resultadoDelete.count === 0) {
            const error = new Error('No se encontraron turnos libres para eliminar en la fecha indicada');
            error.status = 404;
            throw error;
        }

        return { message: `${resultadoDelete.count} turnos libres eliminados.` };
    }
}

module.exports = TurnoService;
