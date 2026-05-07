import postgres from '../../../database/connections/postgres.js';

export default async function CreateAddressController(request, response) {
    try {
        const { name, district, city } = request.body;
        const error = [];

        if (!name) {
            error.push('name obrigatório!');
        }
        if (!district) {
            error.push('district obrigatório!');
        }
        if (!city) {
            error.push('city obrigatório!');
        }

        if (error.length > 0) {
            return response.status(400).json({ error });
        }

        const result = await postgres.query(
            'INSERT INTO addresses (name, district, city) VALUES ($1, $2, $3) RETURNING *',
            [name, district, city]
        );

        return response.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        return response.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = async (req, res) => {
    try {
        const db = req.app.get('db');

        const {
            street,
            number,
            district,
            city,
            state,
            zip_code,
            user_id
        } = req.body;

        const result = await db.query(`
            INSERT INTO addresses
            (
                street,
                number,
                district,
                city,
                state,
                zip_code,
                user_id
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *
        `, [
            street,
            number,
            district,
            city,
            state,
            zip_code,
            user_id
        ]);

        return res.status(201).json(result.rows[0]);

    } catch (error) {
        return res.status(500).json({
            error: true,
            message: error.message
        });
    }
};
