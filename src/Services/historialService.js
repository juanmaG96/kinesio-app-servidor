const prisma = require('../Config/db');

class HistorialService {
    static async getHistorialesPaciente(pacienteId) {
        const historiales = await prisma.historialAtencion.findMany({
            where: { pacienteId }
        });
        if (!historiales || historiales.length === 0) {
            const error = new Error('Historiales no encontrados');
            error.status = 404;
            throw error;
        }
        return historiales;
    }

    static async createHistorial(data) {
        return await prisma.historialAtencion.create({ data });
    }

    static async getHistorialByFecha(fechaString) {
        const fecha = new Date(fechaString);
        const historialF = await prisma.historialAtencion.findFirst({
            where: { fecha }
        });
        if (!historialF) {
            const error = new Error('Historial no encontrado');
            error.status = 404;
            throw error;
        }
        return historialF;
    }

    static async updateHistorial(id, data) {
        return await prisma.historialAtencion.update({
            where: { id },
            data
        });
    }
}

module.exports = HistorialService;
