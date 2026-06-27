const Submit_problem = require('../../models/submitProblem');
const User = require('../../models/user_schema');

const submit_ans_to_DB = async (req, res) => {
  const judgeResults = req.judgeResult;
  const { problemId, problemTitle, language, ans_code, uid, tags } = req.body;

  if (!judgeResults || !Array.isArray(judgeResults)) {
    return res.status(400).json({ error: "Judge result is missing or invalid" });
  }

  // Fetch user from DB using uid
  let user;
  try {
    user = await User.findOne({uid});
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
  } catch (err) {
    return res.status(500).json({ error: "Failed to find user", details: err.message });
  }

  const allAccepted = judgeResults.every(result => result.statusId === 3);
  const status = allAccepted
    ? 'Accepted'
    : judgeResults.find(r => r.status)?.status || 'Unknown';

  try {
    const runtime = Math.max(...judgeResults.map(r => parseFloat(r.time || 0))).toFixed(2) + ' ms';
    const memory = Math.max(...judgeResults.map(r => parseFloat(r.memory || 0))).toFixed(2) + ' MB';

    const submission = new Submit_problem({
      user: user, // Assign user ObjectId
      problemTitle,
      problemId,
      status,
      language,
      code: ans_code,
      runtime,
      memory,
      tags
    });

    await submission.save();

    return res.status(201).json({ message: "Submission saved successfully", submission });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to save submission", details: err.message });
  }
};

module.exports = submit_ans_to_DB;