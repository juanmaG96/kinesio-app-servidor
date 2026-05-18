const KinesiologoService = require('../Services/kinesiologoService');

class KinesiologoController {
    static async getKinesiologos(req, res) {
        const kinesiologos = await KinesiologoService.getKinesiologos();
        res.status(200).json(kinesiologos);
    }

    static async getKinesiologoById(req, res) {
        const kinesiologo = await KinesiologoService.getKinesiologoById(parseInt(req.params.id));
        res.status(200).json(kinesiologo);
    }

    static async createKinesiologo(req, res) {
        const newKinesiologo = await KinesiologoService.createKinesiologo(req.body);
        res.status(201).json(newKinesiologo);
    }

    static async updateKinesiologo(req, res) {
        const kinesiologo = await KinesiologoService.updateKinesiologo(parseInt(req.params.id), req.body);
        res.status(200).json(kinesiologo);
    }

    static async deleteKinesiologo(req, res) {
        const kinesiologo = await KinesiologoService.deleteKinesiologo(parseInt(req.params.id));
        res.status(200).json(kinesiologo);
    }
}

module.exports = KinesiologoController;