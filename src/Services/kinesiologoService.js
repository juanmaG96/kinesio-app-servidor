const prisma = require('../Config/db');

class KinesiologoService {
    static async getKinesiologos() {
        return await prisma.kinesiologo.findMany();
    }

    static async getKinesiologoById(id) {
        const kinesiologo = await prisma.kinesiologo.findUnique({ where: { id } });
        if (!kinesiologo) {
            const error = new Error('Kinesiologo no encontrado');
            error.status = 404;
            throw error;
        }
        return kinesiologo;
    }

    static async createKinesiologo(data) {
        return await prisma.kinesiologo.create({ 
            data:{
                ...data,
                uAdmin: {
                    create: { esAdmin: data.quererSerAdmin || false }
                }
            }
        });
    }

    static async updateKinesiologo(id, data) {
        return await prisma.kinesiologo.update({
            where: { id },
            data
        });
    }

    static async deleteKinesiologo(id) {
        return await prisma.kinesiologo.delete({ where: { id } });
    }
}

module.exports = KinesiologoService;
