import express from 'express';
import { supabase } from '../config/supabaseClient.js';

const router = express.Router();

router.get('/:teamId', async (req, res) => {
    const { teamId } = req.params; // get team id from call
    const { teamName } = req.query;

    const { data, error } = await supabase
    .from('scores_round_1').select('*').eq('team_id', teamId).maybeSingle();

    if (error) {
        console.error('Error fetching:', error);
        return res.status(500).json({ error: 'Database error' });
    }

    if (!data) { // if the row does not already exist then create a new one
        const { data: newRow, error: insertError } = await supabase
            .from('scores_round_1')
            .insert([
                {
                team_id: teamId,
                team_name: teamName,
                total_score: 0,
                },
            ]).select().single();

        if (insertError) {
            console.error('Insert error:', insertError);
            return res.status(500).json({ error: 'Error inserting row' });
        }

        return res.json(newRow);
    }

    return res.json(data);
});

export default router;