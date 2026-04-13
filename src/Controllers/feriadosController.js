const { getFeriados } = require('../Services/feriadosServices');

class FeriadosController {
    static async getFeriadosbyAnio (req, res) {
        try {
            const { anio } = req.params;
            if (!anio || isNaN(anio)) {
                return res.status(400).json({ error: 'Año inválido' });
            }

            const feriados = await getFeriados(anio);
            res.status(200).json(feriados);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = FeriadosController;