const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

BigInt.prototype.toJSON = function() { return this.toString(); };

const prisma = new PrismaClient();

class KinesiologoController {
    static async getKinesiologos(req, res) {
        try {
            const kinesiologos = await prisma.kinesiologo.findMany({
                include: { uAdmin: true },
            });
            res.json(kinesiologos);
    }
    catch(error) {
        res.status(500).json({ error: error.message});
        }
    }

    static async createKinesiologo(req, res) {
        try {
            const { dni, nombre, apellido, mail, contraseña, esAdmin } = req.body;
            
            // Verificar si ya existe
            const existente = await prisma.kinesiologo.findFirst({
                where: { OR: [{ mail }, { dni: BigInt(dni) }] }
            });
            if (existente) {
                return res.status(400).json({ error: 'El mail o DNI ya está registrado' });
            }

            // Hashear la contraseña
            const hashedPassword = await bcrypt.hash(contraseña, 10);

            // Crear el kinesiólogo
            const nuevoKinesiologo = await prisma.kinesiologo.create({
                data: {
                    dni: BigInt(dni),
                    nombre,
                    apellido,
                    mail,
                    contraseña: hashedPassword,
                },
            });

            // Si es admin, crear relación en UAdmin
            if (req.body.esAdmin) {
                await prisma.uAdmin.create({
                    data: {
                        kinesiologoId: nuevoKinesiologo.id,
                        esAdmin: true,
                    },
                });
            }

            res.status(201).json({
                message: 'Kinesiologo creado exitosamente',
                kinesiologo: nuevoKinesiologo,
            });
        } catch (error) {
            console.error('Error al crear kinesiologo:', error);
            res.status(500).json({ error: error.message });
        }
    }

    static async getKinesiologoById(req, res) {
        try {
            const { id } = req.params;
            const kinesiologo = await prisma.kinesiologo.findUnique({
                where: {
                    id: parseInt(id)},
                    include: { uAdmin: true },
            });
            if (!kinesiologo) {
                return res.status(404).json({ error: 'Kinesiologo no encontrado'});
            }
            res.json(kinesiologo);
        }
        catch(error) {
            res.status(500).json({ error: error.message});
        }
    }

    static async getKinesiologoByDni(req, res) {
        try {
            const { dni } = req.params;
            const kinesiologo = await prisma.kinesiologo.findUnique({
                where: { dni: parseInt(dni) },
                include: { uAdmin: true }
            });
            if (!kinesiologo) {
                return res.status(404).json({ error: 'Kinesiologo no encontrado'});
            }
            res.json(kinesiologo);
        }
        catch(error) {
            res.staus(500).json({ error: error.message});
        }
    }

    static async updateKinesiologo(req, res) {
        try {
            const { id } = req.params;
            const { dni, nombre, apellido, mail, contraseña } = req.body;

            const dataToUpdate = { dni, nombre, apellido, mail };
            if (contraseña) {
                dataToUpdate.contraseña = await bcrypt.hash(contraseña, 10);
            }
            const updated = await prisma.kinesiologo.update({
                where: { id: parseInt(id)},
                data: dataToUpdate,
            });
            res.json({
                message: 'Kinesiologo actualizado exitosamente',
                kinesiologo: updated
            });
        } catch(error) {
            res.status(500).json({ error: error.message
            })
        }
    }

    static async deleteKinesiologo(req, res) {
        try {
            const { id } = req.params;

            await prisma.uAdmin.deleteMany({
                where: { kinesiologoId: parseInt(id) },
            });

            const eliminado = await prisma.kinesiologo.delete({
                where: { id: parseInt(id)},
            });
            res.json({ message: 'Kinesiologo eliminado exitosamente',
            kinesiologo: eliminado
            });
        } catch (error) {
            res.status(500).json({ error: error.message});
        }
    }
}

module.exports = KinesiologoController;