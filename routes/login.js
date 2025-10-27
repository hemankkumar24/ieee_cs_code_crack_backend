import express from 'express';
import { supabase } from '../config/supabaseClient.js';
import bcrypt from 'bcryptjs'

const router = express.Router();

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const { data, error } = await supabase.from('authentication_table').select('*')
    .eq('email', email).single()


    if (error || !data) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isValidPassword = await bcrypt.compare(password, data.password);
    if(!isValidPassword) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    return res.status(200).json(data);
});

export default router;
