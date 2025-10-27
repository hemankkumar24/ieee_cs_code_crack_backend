import express from 'express';

const router = express.Router();

router.post('/', async (req, res) => {
    try
    {
        const { selectedOption, version_list, options_suffix, currentCode, questions, selectedQuestionId } = req.body;

        const language = selectedOption.toLowerCase() === 'cpp' ? 'c++' : selectedOption.toLowerCase();
        const version = version_list[selectedOption.toLowerCase()];
        const extension = options_suffix[selectedOption.toLowerCase()];

        const testCase = questions.find(q => q.id == selectedQuestionId)?.test_case || '';

        const pistonResponse = await fetch('https://emkc.org/api/v2/piston/execute', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                language,
                version,
                files: [
                {
                    name: `main.${extension}`,
                    content: currentCode,
                },
                ],
                stdin: testCase,
            }),
        });

        const data = await pistonResponse.json();
        res.status(200).json(data);
    }
    catch (error)
    {
        res.status(500).json({ error: 'Failed to execute code' });
    }
});

export default router;