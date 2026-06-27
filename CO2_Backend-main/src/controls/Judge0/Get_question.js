const Problem = require('../../models/demo_problem');

const Get_question = async (req, res) => {    
    const id = req.params.id; // <-- Access the :id from the URL
    const {uid} = req.user;// atach it with question
    
    try {
        const question = await Problem.findOne({ problemId: id });

        if (!question) {
            res.status(404).send({ message: 'Problem not found' });
        }

        res.status(200).json({question,uid});
    } catch (err) {
        console.error('Error fetching problem:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = Get_question;
