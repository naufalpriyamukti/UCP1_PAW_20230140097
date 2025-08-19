const db = require('../config/database');

class BukuModel {
    static async getAll() {
        const [rows] = await db.query('SELECT * FROM buku');
        return rows;
    }

    static async getById(id) {
        const [rows] = await db.query('SELECT * FROM buku WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(buku) {
        const { judul, pengarang, tahun_terbit, jumlah_halaman } = buku;
        const [result] = await db.query(
            'INSERT INTO buku (judul, pengarang, tahun_terbit, jumlah_halaman) VALUES (?, ?, ?, ?)',
            [judul, pengarang, tahun_terbit, jumlah_halaman]
        );
        return result.insertId;
    }

    static async update(id, buku) {
        const { judul, pengarang, tahun_terbit, jumlah_halaman } = buku;
        const [result] = await db.query(
            'UPDATE buku SET judul = ?, pengarang = ?, tahun_terbit = ?, jumlah_halaman = ? WHERE id = ?',
            [judul, pengarang, tahun_terbit, jumlah_halaman, id]
        );
        return result.affectedRows;
    }

    static async delete(id) {
        const [result] = await db.query('DELETE FROM buku WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = BukuModel;