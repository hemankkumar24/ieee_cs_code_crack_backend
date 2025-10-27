import express from 'express';
import { supabase } from '../config/supabaseClient.js';

const router = express.Router();

router.get('/get_questions_1', async (req, res) => {
    const { data, error } = await supabase.from('questions_round_1').select('*')

    if (error) {
        console.error('Error fetching:', error);
        return res.status(500).json({ error: 'Database error' });
    }

    else
    {
        return res.json(data);
    }
});

export default router;
