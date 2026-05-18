const { z } = require('zod');

const loginSchema = {
    body: z.object({
        mail: z.string().email('Debe ser un email válido'),
        contraseña: z.string().min(1, 'La contraseña es obligatoria')
    })
};

module.exports = { loginSchema };
