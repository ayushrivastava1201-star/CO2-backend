const Problem = require('../../models/demo_problem');

const Get_all_questions = async (req,res)=>{

     try {
        const problems = await Problem.find({}, 'title topic_tags difficulty problemId'); // Only select needed fields

        const formatted = problems.map(({ title, topic_tags, difficulty, problemId }) => ({
            title,
            topic_tags,
            difficulty,
            problemId
        }));

        res.status(200).send(formatted);
    } catch (err) {
        console.error('Error fetching problems:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = Get_all_questions;