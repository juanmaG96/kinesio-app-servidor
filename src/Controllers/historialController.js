const HistorialService = require('../Services/historialService');

class HistorialController {
    static async getHistorialesPaciente(req, res) {
        const historiales = await HistorialService.getHistorialesPaciente(parseInt(req.params.pacienteId));
        res.status(200).json(historiales);
    }

    static async createHistorial(req, res) {
        const newHistorial = await HistorialService.createHistorial(req.body);
        res.status(201).json(newHistorial);
    }

    static async gethistorialByFecha(req, res) {
        const historialF = await HistorialService.getHistorialByFecha(req.params.fecha);
        res.status(200).json(historialF);
    }

    static async updateHistorial(req, res) {
        const historial = await HistorialService.updateHistorial(parseInt(req.params.id), req.body);
        res.status(200).json(historial);
    }
}

module.exports = HistorialController;