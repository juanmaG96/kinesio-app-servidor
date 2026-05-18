const errorHandler = (err, req, res, next) => {
    console.error(err);

    // Errores de Prisma
    if (err.code) {
        if (err.code === 'P2002') {
            return res.status(409).json({ error: 'Ya existe un registro con ese valor único.' });
        }
        if (err.code === 'P2025') {
            return res.status(404).json({ error: 'Recurso no encontrado.' });
        }
    }

    // Errores de Zod y otros generados en el negocio
    const statusCode = err.status || 500;
    const message = err.message || 'Error interno del servidor';
    
    res.status(statusCode).json({ error: message });
};

module.exports = errorHandler;
