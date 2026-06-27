# Judge0 Code Execution & Problem Ingestion Engine

An asynchronous code execution and coding problem management pipeline built with Node.js. This system uses the **Judge0 API** via RapidAPI to submit, validate, and retrieve batch code submissions across multiple isolated test cases. It also provides an automated seeding script to feed structured LeetCode-style coding questions into a MongoDB database.

---

## 🚀 Features

* **Batch Code Execution:** Submit multiple custom inputs for a code snippet concurrently using Judge0's batch processing.
* **Asynchronous Token Polling:** Send source code and test inputs to obtain submission tokens, and safely retrieve decoded output results (`stdout`, `stderr`, or `compile_output`) asynchronously.
* **Auto-Decoding:** Automatic handling and conversion of base64-encoded strings returned by Judge0 into readable runtime outputs.
* **Problem Seeding Pipeline:** Effortlessly seed structured data for coding problems (including metadata, problem descriptions, test inputs/outputs, boilerplate structures, and driving `main()` code) into MongoDB via Mongoose.
* **Data Validation Utilities:** Clean abstraction layer for input registration parameters using validation rules via `validatorjs` and `validator`.

---

## 📂 Repository Structure

```bash
├── config/
│   └── (Environment configurations)
├── models/
│   └── demo_problem.js      # Mongoose Schema defining the Problem structural data
├── push_question.js        # Seed script that connects to MongoDB and inserts coding challenges
├── Judge0_util_function.js # Component that initiates the batch compilation payload to Judge0
├── Get_batch_token.js      # Component that retrieves and maps runtime metrics (memory, time, logs)
├── validate.js             # Form validation middleware processing strings, emails, and passwords
└── README.md