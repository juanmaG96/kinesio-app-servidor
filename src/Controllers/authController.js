const AuthService = require('../Services/authService');

class AuthController {
    static async login(req, res) {
        const authData = await AuthService.login(req.body.mail, req.body.contraseña);
        res.status(200).json({ message: 'Login exitoso', token: authData.token });
    }
}

module.exports = AuthController;