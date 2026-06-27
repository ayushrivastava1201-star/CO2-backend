const axios = require('axios');
require('dotenv').config();


const Get_batch_token = async (token_array) => {
    // Step 1: Extract token strings from the array of objects
    console.log(token_array);
    const tokenString = token_array.map(obj => obj.token).join(',');
    
    const options = {
        method: 'GET',
        url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
        params: {
            tokens: tokenString,
            base64_encoded: 'true',
            fields: '*'
        },
        headers: {
            'x-rapidapi-key':process.env.X_RAPIDAPI_KEY,
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
        }
    };

    try {
        
        const response = await axios.request(options);
        
        const processedResults = response.data.submissions.map(sub => {
            // Decode stdout if present, else use empty string
            const decodedOutput = sub.stdout
                ? Buffer.from(sub.stdout, 'base64').toString('utf-8').trim()
                : '';

            // Decode stderr or compile_output if there's an error
            const decodedError = sub.stderr
                ? Buffer.from(sub.stderr, 'base64').toString('utf-8').trim()
                : sub.compile_output
                ? Buffer.from(sub.compile_output, 'base64').toString('utf-8').trim()
                : '';

            const timeInMs = sub.time ? (parseFloat(sub.time) * 1000).toFixed(2) : '0.00';
            const memoryInKB = sub.memory ? (sub.memory / 1024).toFixed(2) : '0.00';

            return {
                output: decodedOutput || decodedError, // Prefer stdout, fallback to error
                time: timeInMs,
                memory: memoryInKB,
                status: sub.status.description,
                statusId: sub.status.id
            };
        });


        return(processedResults);


    } catch (error) {
        return ('Get_batch_token: '+error);
    }
};

module.exports = Get_batch_token;