const express = require('express');
const recive_ans = require('../middleware/recive_ans');
const Get_all_questions = require('../controls/Judge0/Get_all_questions');
const Get_question = require('../controls/Judge0/Get_question');
const send_result = require('../controls/Judge0/send_result');
const submit_ans_to_DB = require('../controls/Judge0/submit_ans_to_DB');
const redis_token_veri = require('../middleware/redis_token_veri')

const judge0_connect = express.Router();
judge0_connect.post('/recive_ans', recive_ans, redis_token_veri,send_result);
judge0_connect.post('/submit_ans', recive_ans, redis_token_veri,submit_ans_to_DB);

judge0_connect.get('/getallquestion', redis_token_veri, Get_all_questions);
judge0_connect.get('/getquestion/:id', redis_token_veri, Get_question);

module.exports = judge0_connect;