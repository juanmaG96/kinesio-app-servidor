const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const { readPrivateKey } = require('../Config/authJWT');

const prisma = new PrismaClient();
const privateKey = readPrivateKey();

class AuthController {
    static async login(req, res) {
        try {
            const { mail, contraseña } = req.body;

            const user = await prisma.kinesiologo.findUnique({
                where: { mail }
            });
            if (!user) {
                return res.status(404).json({ error: 'Usuario no encontrado'});
            }

            //comparar contraseña
            const isMatch = await bcrypt.compare(contraseña, user.contraseña);
            if (!isMatch) {
                return res.status(401).json({ error: 'Contraseña incorrecta'});
            }
            // generar token firmado
            const token = jwt.sign(
                { id: user.id, mail: user.mail },
                privateKey,
                { algorithm: 'RS256', expiresIn: '4h' }
            );

            res.json({ message: 'Login exitoso', token });
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
}

module.exports = AuthController;