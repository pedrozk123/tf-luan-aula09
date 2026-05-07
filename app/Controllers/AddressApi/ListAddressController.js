import postgres from '../../../database/connections/postgres.js';

export default async function ListAddressController(request, response) {
    try {
        const result = await postgres.query('SELECT * FROM addresses');
        return response.json(result.rows);
    } catch (error) {
        console.error(error);
        return response.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = async (req, res) => {
    try {
        const db = req.app.get('db');

        const result = await db.query(`
            SELECT *
            FROM addresses
            ORDER BY id
        `);

        return res.status(200).json(result.rows);

    } catch (error) {
        return res.status(500).json({
            error: true,
            message: error.message
        });
    }
};