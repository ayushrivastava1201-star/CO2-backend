const express = require('express');
const Main = require('./config/data_base');
const cookieParser = require('cookie-parser');
const client = require('./config/redis')
const userAuthRoutes = require('./routes/user_auth');
const judge0_connect = require('./routes/judge0_connect');
const cors = require('cors')
require('dotenv').config();

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    optionsSuccessStatus: 200 // some 
}))

app.use(express.json());
app.use(cookieParser());
app.use('/auth', userAuthRoutes);
app.use('/judge0_connect', judge0_connect);
 
//variables
const port = process.env.PORT;
//___________________

const run_server = async()=>{
    try{
        await Promise.all([Main(),client.connect()]);
        console.log('DB conected');
        
        app.listen(process.env.PORT,()=>{
            console.log('port: '+process.env.PORT)
        })
    }catch(err){
        console.log(err.message);
    }
}

run_server();


