const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../Config/db');
const { readPrivateKey } = require('../Config/authJWT');

const privateKey = readPrivateKey();

class AuthService {
    static async login(mail, contraseña) {
        const user = await prisma.kinesiologo.findUnique({
            where: { mail },
            include: {
            uAdmin: true 
        }
        });
        if (!user) {
            const error = new Error('Usuario no encontrado');
            error.status = 404;
            throw error;
        }

        const isMatch = await bcrypt.compare(contraseña, user.contraseña);
        if (!isMatch) {
            const error = new Error('Contraseña incorrecta');
            error.status = 401;
            throw error;
        }

        const valorEsAdmin = user.uAdmin?.esAdmin || false;

        const token = jwt.sign(
            { id: user.id, mail: user.mail, nombre: user.nombre, esAdmin: valorEsAdmin },
            privateKey,
            { algorithm: 'RS256', expiresIn: '4h' }
        );

        return { token };
    }
}

module.exports = AuthService;
