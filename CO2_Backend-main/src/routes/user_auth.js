const express = require('express');
const signIn = require('../controls/Authentication/signIn');
const signUp = require('../controls/Authentication/signUp');
const logOut = require('../controls/Authentication/logOut');
const redis_token_veri = require('../middleware/redis_token_veri')


const user_auth = express.Router();
user_auth.post('/signup', signUp);
user_auth.post('/signin', signIn);
user_auth.post('/logout', redis_token_veri, logOut);

user_auth.get('/check', redis_token_veri, (req,res)=>{
    const reply = {
        email:req.user.email,
        first_name:req.user.first_name,
        uid:req.user.uid
    }

    res.status(200).json(reply)
});


module.exports = user_auth;