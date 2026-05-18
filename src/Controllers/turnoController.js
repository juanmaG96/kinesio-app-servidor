const TurnoService = require('../Services/turnoService');

class TurnoController {
    static async getTurnos(req, res) {
        const turnos = await TurnoService.getTurnos();
        res.status(200).json(turnos);
    }

    static async getTurnosByFecha(req, res) {
        const turnos = await TurnoService.getTurnosByFecha(req.params.fecha);
        res.status(200).json(turnos);
    }

    static async getTurnoById(req, res) {
        const turno = await TurnoService.getTurnoById(parseInt(req.params.id));
        if (!turno) {
            return res.status(404).json({ error: 'Turno no encontrado' });
        }
        res.status(200).json(turno);
    }

    static async getTurnosByPacienteId(req, res) {
        const turnos = await TurnoService.getTurnosByPacienteId(parseInt(req.params.pacienteId));
        res.status(200).json(turnos);
    }

    static async createTurno(req, res) {
        const newTurno = await TurnoService.createTurno(req.body);
        res.status(201).json(newTurno);
    }

    static async updateTurno(req, res) {
        const updatedTurno = await TurnoService.updateTurno(parseInt(req.params.id), req.body);
        res.status(200).json(updatedTurno);
    }

    static async cancelarTurnoById(req, res) {
        const turnoCancelado = await TurnoService.cancelarTurnoById(parseInt(req.params.id));
        res.status(200).json(turnoCancelado);
    }

    static async deleteTurnoById(req, res) {
        const turnoEliminado = await TurnoService.deleteTurnoById(parseInt(req.params.id));
        res.status(200).json(turnoEliminado);
    }

    static async deleteTurnosLibresByFecha(req, res) {
        const result = await TurnoService.deleteTurnosLibresByFecha(req.params.fecha);
        res.status(200).json(result);
    }
}

module.exports = TurnoController;