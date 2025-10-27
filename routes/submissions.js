// routes/submissions.js
import express from 'express';
import { supabase } from '../config/supabaseClient.js';
import e from 'express';

const router = express.Router();

router.post('/submit', async (req, res) => {
  const { teamId, questionId, isCorrect } = req.body;

  try {
    const { data, error } = await supabase.from('submissions_round_1').select('*').eq('team_id', teamId)
    .eq('question_id', parseInt(questionId)).maybeSingle(); // check if a submission for that question already exists

    if(!data) // if it does NOT
    {
        const {error: insertError} = await supabase.from('submissions_round_1').insert([{team_id: teamId, question_id: parseInt(questionId), is_correct: true}])
        // make a submission row marking it correct

        const {data: scoreData, error: scoreError} = await supabase.from('scores_round_1').select('total_score').eq('team_id', teamId).maybeSingle();
        // get the current score for the team 
        const current_score = scoreData ? scoreData.total_score : 0;
        
        // and update it by incrementing it by 10
        const {error: scoreUpdateError} = await supabase.from('scores_round_1').update({'total_score': current_score + 10}).eq('team_id', teamId);

        return res.status(200).json({ success: true, message: 'Score updated by 10', alreadySubmitted: false});
    }
    else
    {
        return res.status(200).json({success: true, message: 'Submission already exists', alreadySubmitted: true});
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

export default router;
