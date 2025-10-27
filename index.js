import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import scoresRouter from './routes/scores.js';
import submissionsRouter from './routes/submissions.js';
import questionsRouterOne from './routes/questions_round_1.js';
import leaderboardOne from './routes/leaderboard_round_1.js';
import executeRoute from './routes/execute.js';
import authentication from './routes/login.js';

const app = express();
app.use(express.json());

// env
dotenv.config();

// cors setup 
const allowedOrigin = 'http://localhost:5173';
app.use(cors({origin: allowedOrigin})); 

// test route
app.get('/', (req, res) => {
  res.send('Server Running');
});

// to fetch team score and create a new row if the row does not already exist
app.use('/api/scores', scoresRouter);

// to check if a submission already exists and if it does to not increment the score
app.use('/api/submissions', submissionsRouter);
 
// to fetch round 1 questions
app.use('/api/questions', questionsRouterOne);

// to fetch round 1 leaderboard
app.use('/api/leaderboard/', leaderboardOne)


// EXECUTION LOGIC STARTS HERE
const jobQueue = []; // array which will act as queue

setInterval(() => {
  for (let i = 0; i < 4 && jobQueue.length > 0; i++) { /// loops through the first 4 jobs
    const job = jobQueue.shift(); // and runs them one by one
    job(); // each job which is a function
  }
}, 1000) // function that runs code every second


// to execute code 
app.use('/api/execute', (req, res, next) => {
  jobQueue.push(() => {
    executeRoute.handle(req, res, next);
  });
});
// EXECUTION LOGIC ENDS HERE


// to verify participants login details
app.use('/api', authentication);

app.listen(5000, () => console.log('Server running on port 5000'));
 