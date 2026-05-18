const { getFeriados } = require('../Services/feriadosServices');

class FeriadosController {
    static async getFeriadosbyAnio (req, res) {
        const { anio } = req.params;
        if (!anio || isNaN(anio)) {
            const error = new Error('Año inválido');
            error.status = 400;
            throw error;
        }

        const feriados = await getFeriados(anio);
        res.status(200).json(feriados);
    }
}

module.exports = FeriadosController;