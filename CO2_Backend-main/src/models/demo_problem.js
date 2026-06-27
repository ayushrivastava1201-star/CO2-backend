const mongoose = require('mongoose');

// Define the Code Schema
const CodeSchema = new mongoose.Schema({
  languageId: {
    type: Number,
    required: true,
  },
  languageName: {
    type: String,
    required: true,
  },
  boiler_function: {
    type: String,
    required: true,
  },
  main_code: {
    type: String,
    required: true,
  },
});

// Define the Problem Schema
const ProblemSchema = new mongoose.Schema({
  problemId: {
    type: Number,
    required: true,
    unique: true,
  },
  title: {
    type: String,
    required: true,
  },
  problem_description: {
    type: String,
    required: true,
  },
  topic_tags: {
    type: [String],
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true,
  },
  example_1: {
    type: String,
    required: true,
  },
  example_2: String,
  example_3: String,
  input: {
    type: [String],
    required: true,
  },
  output: {
    type: [String],
    required: true,
  },
  coding: {
    type: [CodeSchema],
    required: true,
  },
}, {
  timestamps: true,
});

const Problem = mongoose.model('Problem', ProblemSchema);
module.exports = Problem;
