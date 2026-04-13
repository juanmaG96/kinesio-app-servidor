const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

BigInt.prototype.toJSON = function() { return this.toString(); };

class PacienteController {
    static async getPacientes(req, res) {
        try {
            const pacientes = await prisma.paciente.findMany();
            res.json(pacientes);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }

    static async createPaciente(req, res) {
        try {
            const newPaciente = await prisma.paciente.create({
                data: req.body,
            });
            res.json(newPaciente);
        }
        catch(error) {
            res.status(500).json({ error: error.message})
        }
    }

    static async getPacienteById(req, res) {
        try {
            const { id } = req.params;
            const paciente = await prisma.paciente.findUnique({
                where: {
                    id: parseInt(id)},
            });
            if (!paciente) {
                return res.status(404).json({ error: 'Paciente no encontrado'});
            }
            res.json(paciente);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }

    static async getPacienteByDni(req, res) {
        try {
            const { dni } = req.params;
            const paciente = await prisma.paciente.findUnique({
                where: { dni: parseInt(dni) },
            });
            if (!paciente) {
                return res.status(404).json({ error: 'Paciente no encontrado'});
            }
            res.json(paciente);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }

    static async updatePaciente(req, res) {
        try {
            const { id } = req.params;
            const { nombre, apellido, direccion, celular, obraSocial } = req.body;
            const paciente = await prisma.paciente.update({
                where: { id: parseInt(id)},
                data: {
                    nombre,
                    apellido,
                    direccion,
                    celular,
                    obraSocial,
                }
            });
            res.json(paciente);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }

    static async deletePaciente(req, res) {
        try {
            const { id } = req.params;
            const paciente = await prisma.paciente.delete({
                where: { id: parseInt(id)},
            });
            res.json(paciente);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }
}

module.exports = PacienteController ;