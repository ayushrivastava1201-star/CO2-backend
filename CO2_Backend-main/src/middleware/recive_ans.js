const Problem = require("../models/demo_problem");
const Batch = require("../utils/Judge0_util_function");
const Get_batch_token = require("../utils/Get_batch_token");

const recive_ans = async (req, res, next) => {
  const { problemId, languageId, ans_code } = req.body;
  if (!problemId || !languageId || !ans_code) {
    res.status(400).send({ error: "Missing required fields" });
  }

  try {
    // 1. Find the problem in the database
    const problem = await Problem.findOne({ problemId });
    // 2. Find the code block for the requested language
    const languageEntry = problem.coding.find(
      (code) => code.languageId === languageId,
    );

    // Concatenate user code with boilerplate
    const concat_code =
      `#include <bits/stdc++.h>
using namespace std;

` +
      ans_code +
      "\n" +
      languageEntry.main_code;
    //------------------------------------

    if (!problem) {
      res.status(404).send({ error: "Problem not found" });
    }

    //creating a object for judge0
    const obj_for_judge0 = {
      language_id: languageId,
      MAIN_code: concat_code,
      input: problem.input,
      output: problem.output,
    };

    const respon = await Batch(obj_for_judge0);

    setTimeout(async () => {
      const final_obj = await Get_batch_token(respon);
      // Attach result to req or res.locals
      req.judgeResult = final_obj;
      next(); // Call the next middleware
    }, 1500);
  } catch (err) {
    next(err);
  }
};

module.exports = recive_ans;
