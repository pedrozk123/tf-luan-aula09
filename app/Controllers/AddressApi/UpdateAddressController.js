import postgres from '../../../database/connections/postgres.js';

export default async function UpdateAddressController(request, response) {
    try {
        const { id } = request.params;
        const { name, district, city } = request.body;

        if (!name || !district || !city) {
            return response.status(400).json({ error: 'Name, district and city are required' });
        }

        const result = await postgres.query(
            'UPDATE addresses SET name = $1, district = $2, city = $3 WHERE id = $4 RETURNING *',
            [name, district, city, id]
        );

        if (result.rows.length === 0) {
            return response.status(404).json({ error: 'Address not found' });
        }

        return response.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        return response.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = async (req, res) => {
    try {
        const db = req.app.get('db');
        const { id } = req.params;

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
            UPDATE addresses
            SET
                street = $1,
                number = $2,
                district = $3,
                city = $4,
                state = $5,
                zip_code = $6,
                user_id = $7
            WHERE id = $8
            RETURNING *
        `, [
            street,
            number,
            district,
            city,
            state,
            zip_code,
            user_id,
            id
        ]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: true,
                message: 'Address not found'
            });
        }

        return res.status(200).json(result.rows[0]);

    } catch (error) {
        return res.status(500).json({
            error: true,
            message: error.message
        });
    }
};
