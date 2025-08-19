const BukuModel = require('../models/bukuModel');

class BukuController {
    static async index(req, res) {
        try {
            const buku = await BukuModel.getAll();
            res.render('buku/index', { buku });
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static async show(req, res) {
        try {
            const buku = await BukuModel.getById(req.params.id);
            if (!buku) {
                return res.status(404).send('Buku tidak ditemukan');
            }
            res.render('buku/show', { buku });
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static createForm(req, res) {
        res.render('buku/create');
    }

    static async create(req, res) {
        try {
            await BukuModel.create(req.body);
            res.redirect('/buku');
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static async editForm(req, res) {
        try {
            const buku = await BukuModel.getById(req.params.id);
            if (!buku) {
                return res.status(404).send('Buku tidak ditemukan');
            }
            res.render('buku/edit', { buku });
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static async update(req, res) {
        try {
            const affectedRows = await BukuModel.update(req.params.id, req.body);
            if (affectedRows === 0) {
                return res.status(404).send('Buku tidak ditemukan');
            }
            res.redirect('/buku');
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static async delete(req, res) {
        try {
            const affectedRows = await BukuModel.delete(req.params.id);
            if (affectedRows === 0) {
                return res.status(404).send('Buku tidak ditemukan');
            }
            res.redirect('/buku');
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }
}

module.exports = BukuController;