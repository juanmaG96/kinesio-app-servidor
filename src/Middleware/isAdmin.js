const prisma = require('../Config/db');

const isAdmin = async (req, res, next) => {
    const userId = req.user.id || req.user.sub;

    try {
        const adminRecord = await prisma.uAdmin.findUnique({
            where: { kinesiologoId: parseInt(userId) }
        });

        if (!adminRecord || !adminRecord.esAdmin) {
            return res.status(403).json({
                error: 'Accesos denegado. Se requieren permisos de administrador'
            });
        }
        next(); //es admin, puede continuar
    } catch (error) {
        next(error);
    }
};

module.exports = isAdmin;