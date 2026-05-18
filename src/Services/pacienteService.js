const prisma = require('../Config/db');

class PacienteService {
    static async getPacientes() {
        return await prisma.paciente.findMany();
    }

    static async createPaciente(data) {
        return await prisma.paciente.create({ data });
    }

    static async getPacienteById(id) {
        const paciente = await prisma.paciente.findUnique({ where: { id } });
        if (!paciente) {
            const error = new Error('Paciente no encontrado');
            error.status = 404;
            throw error;
        }
        return paciente;
    }

    static async getPacienteByDni(dni) {
        const paciente = await prisma.paciente.findUnique({ where: { dni } });
        if (!paciente) {
            const error = new Error('Paciente no encontrado');
            error.status = 404;
            throw error;
        }
        return paciente;
    }

    static async updatePaciente(id, data) {
        return await prisma.paciente.update({
            where: { id },
            data
        });
    }

    static async deletePaciente(id) {
        return await prisma.paciente.delete({ where: { id } });
    }
}

module.exports = PacienteService;
