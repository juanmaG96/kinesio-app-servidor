const PacienteService = require('../Services/pacienteService');

class PacienteController {
    static async getPacientes(req, res) {
        const pacientes = await PacienteService.getPacientes();
        res.status(200).json(pacientes);
    }

    static async createPaciente(req, res) {
        const newPaciente = await PacienteService.createPaciente(req.body);
        res.status(201).json(newPaciente);
    }

    static async getPacienteById(req, res) {
        const paciente = await PacienteService.getPacienteById(parseInt(req.params.id));
        res.status(200).json(paciente);
    }

    static async getPacienteByDni(req, res) {
        const paciente = await PacienteService.getPacienteByDni(BigInt(req.params.dni));
        res.status(200).json(paciente);
    }

    static async updatePaciente(req, res) {
        const paciente = await PacienteService.updatePaciente(parseInt(req.params.id), req.body);
        res.status(200).json(paciente);
    }

    static async deletePaciente(req, res) {
        const paciente = await PacienteService.deletePaciente(parseInt(req.params.id));
        res.status(200).json(paciente);
    }
}

module.exports = PacienteController;