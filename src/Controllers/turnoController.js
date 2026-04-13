const { TipoEstado } = require('@prisma/client');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const tipoEstado = TipoEstado;

class TurnoController {
    static async getTurnos(req, res) {
        try {
            const turnos = await prisma.turno.findMany({
                include: {
                    paciente: true,
                    kinesiologo: true
                },
                orderBy: {
                    horaInicio: 'asc' // Opcional: ordena los turnos por hora
                },
        });
            res.status(201).json(turnos);
        }
        catch(error) {
            console.error("Error en getTurnos:", error);
            res.status(500).json({ error: error.message});
        }
    }

    static async getTurnosByFecha(req, res) {
        try {
        const { fecha } = req.params; // ej: "2025-10-17"

        // 1. Crear el rango de fechas para todo el día
        const inicioDelDia = new Date(fecha);
        inicioDelDia.setUTCHours(0, 0, 0, 0); // Establece la hora a 00:00:00 UTC

        const finDelDia = new Date(fecha);
        finDelDia.setUTCHours(23, 59, 59, 999); // Establece la hora a 23:59:59 UTC

        const turnos = await prisma.turno.findMany({
            where: {
            // 2. Usar los operadores 'gte' (mayor o igual que) y 'lte' (menor o igual que)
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
                    horaInicio: 'desc'
                }
        });
        res.json(turnos);
        } catch (error) {
        res.status(500).json({ error: error.message });
        }
    }

    static async getTurnoById(req, res) {
        try {
            const { id } = req.params;
            const turno = await prisma.turno.findUnique({
                where: { id: parseInt(id)},
            });
            if (!turno) {
                return res.status(404).json({ error: 'Turno mo encontrado'});
            }
            res.json(turno);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }

    static async getTurnosByPacienteId(req, res) {
        try {
            const { pacienteId } = req.params;
            const turnos = await prisma.turno.findMany({
                where: { 
                    pacienteId: parseInt(pacienteId) 
                },
                include: {
                    kinesiologo: {
                        select: { nombre: true, apellido: true }
                    }
                },
                orderBy: {
                    horaInicio: 'desc'
                }
            });
            res.json(turnos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async createTurno(req, res) {
        try {
            const {fecha, horaInicio, horaFin, pacienteId, kinesiologoId} = req.body;

            const paciente = await prisma.paciente.findUnique({
                where: { id: pacienteId }
            });
            if (!paciente) {
                return res.status(404).json({ error: `El paciente con id ${pacienteId} no fue encontrado.` });
            }
            const kinesiologo = await prisma.kinesiologo.findUnique({
                where: { id: kinesiologoId }
            });
            if (!kinesiologo) {
                return res.status(404).json({ error: `El kinesiólogo con id ${kinesiologoId} no fue encontrado.` });
            }

            if (!fecha || !horaInicio || !horaFin) {
                return res.status(400).json({ error: 'Faltan campos requeridos' });
            }

            const newTurno = await prisma.turno.create({
                data: {
                    estado: tipoEstado.ASIGNADO,
                    fecha: new Date(fecha),
                    horaInicio: new Date(horaInicio),
                    horaFin: new Date(horaFin),
                    pacienteId,
                    kinesiologoId
                }
            });
            res.status(201).json(newTurno);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }

    static async updateTurno(req, res) {
        try {
            const { id } = req.params;
            const { fecha, horaInicio, horaFin, estado, pacienteId, kinesiologoId } = req.body;
            const updatedTurno = await prisma.turno.update({
                where: { id: parseInt(id) },
                data: {
                    fecha: fecha ? new Date(fecha) : undefined,
                    horaInicio: horaInicio ? new Date(horaInicio) : undefined,
                    horaFin: horaFin ? new Date(horaFin) : undefined,
                    estado: tipoEstado[estado] ? tipoEstado[estado] : undefined,
                    pacienteId,
                    kinesiologoId
                }
            });
            res.json(updatedTurno);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async cancelarTurnoById(req, res) {
        try {
            const { id } = req.params;

            const turnoCancelado = await prisma.turno.update({
                where: {
                    id: parseInt(id)
                },
                data: {
                    estado: 'CANCELADO'
                },
                include: {
                    kinesiologo: {
                        select: { nombre: true, apellido: true }
                    }
                }
            });
            res.json(turnoCancelado);
        } catch (error) {
            if (error.code === 'P2025') {
                return res.status(404).json({ error: 'Turno no encontrado.'})
            }
            res.status(500).json({ error: error.message});
        }
    } 

    static async deleteTurnoById(req, res) {
        try {
            const { id } = req.params;
            const turnoEliminado = await prisma.turno.delete({
                where: { 
                    id: parseInt(id) 
                },
            });
            res.json(turnoEliminado);
        } catch (error) {
            if (error.code === 'P2025') {
                return res.status(404).json({ error: 'Turno no encontrado.' });
            }
            res.status(500).json({ error: error.message });
        }
    }

    static async deleteTurnosLibresByFecha(req, res) {
        try {
            const { fecha } = req.params;
            const inicioDelDia = new Date(fecha);
            inicioDelDia.setUTCHours(0, 0, 0, 0);

            const finDelDia = new Date(fecha);
            finDelDia.setUTCHours(23, 59, 59, 999);
            
            const resultadoDelete = await prisma.turno.deleteMany({
                where: {
                fecha: {
                    gte: inicioDelDia,
                    lte: finDelDia,
                },
                estado: TipoEstado.LIBRE,
                }
            });
            if (resultadoDelete.count === 0) {
                return res.status(404).json({ error: 'No se encontraron turnos libres para eliminar en la fecha indicada' });
            } 
            res.json({ message: `${resultadoDelete.count} turnos libres eliminados.` });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = TurnoController;