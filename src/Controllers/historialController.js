const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class HistorialController {
    static async getHistorialesPaciente(req, res) {
        try {
            const { pacienteId } = req.params;
            const historiales = await prisma.historiales.findMany({
            where: { pacienteId: parseInt(pacienteId) },
        });
        if (!historiales) {
            return res.status(404).json({ error: 'Historiales no encontrados'});
        }
        res.json(historiales);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }

    static async createHistorial(req, res) {
        try {
            const newHistorial = await prisma.historial.create({
                data: req.body,
            });
            res.json(newHistorial);
        }
        catch(error) {
            res.status(500).json({ error: error.message})
        }
    }

    static async gethistorialByFecha(req, res) {
        try {
            const { fecha } = req.params;
            const historialF = await prisma.historial.findUnique({
                where: { fecha: fecha},
            });
            if (!historialF) {
                return res.status(404).json({ error: 'Historial no encontrado'});
            }
            res.json(historialF);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }

    static async updateHistorial(req, res) {
        try {
            const { id } = req.params;
            const { descripcion, tratamiento} = req.body;
            const historial = await prisma.historial.update({
                where: { id: parseInt(id)},
                data: {
                    descripcion,
                    tratamiento,
                }
            });
            res.json(historial);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }
}

module.exports = HistorialController;