const { ZodError } = require('zod');

const validateRequest = (schema) => (req, res, next) => {
    try {
        if (schema.body) req.body = schema.body.parse(req.body);
        if (schema.params) req.params = schema.params.parse(req.params);
        if (schema.query) req.query = schema.query.parse(req.query);
        next();
    } catch (error) {
        if (error instanceof ZodError) {

            console.log("📩 PARÁMETRO RECIBIDO:", req.params);
            console.log("🔥 ERROR REAL DE ZOD:", error);

            if (error instanceof ZodError) {
                return res.status(400).json({
                    error: 'Error de validación',
                    // Mandamos a Postman todo el objeto crudo para poder leerlo
                    details: error.issues || error.errors || "No se pudieron extraer los detalles"
                });
            }
            // return res.status(400).json({
            //     error: 'Error de validación',
            //     details: error.errors?.map(e => ({ path: e.path.join('.'), message: e.message })) || []
            // });
        }
        next(error);
    }
};

module.exports = validateRequest;
