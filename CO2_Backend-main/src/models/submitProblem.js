const mongoose = require('mongoose');

const problemSubmissionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to your User schema
    required: true,
  },
  problemTitle: {
    type: String,
    required: true,
  },
  problemId: {
    type: String, // optional: a unique ID from LeetCode like "two-sum"
    required: true,
  },
  status: {
    type: String,
    enum: ['Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Runtime Error', 'Compilation Error'],
    required: true,
  },
  language: {
    type: String,
    enum: ['C++', 'Java', 'Python', 'JavaScript', 'Go', 'C', 'Other'],
    required: true,
  },
  code: {
    type: String,
    required: true,
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
  runtime: {
    type: String, // e.g., "12 ms"
  },
  memory: {
    type: String, // e.g., "8.3 MB"
  },
  tags: [String], // optional tags like ['array', 'dynamic programming']
});

const Submit_problem = mongoose.model('ProblemSubmission', problemSubmissionSchema);
module.exports = Submit_problem;
