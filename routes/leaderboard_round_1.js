import express from 'express';
import { supabase } from '../config/supabaseClient.js';

const router = express.Router();

router.get('/get_leaderboard_1', async (req, res) => {
    const { data, error } = await supabase.from('scores_round_1').select('*').order('total_score', { ascending: false });
    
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