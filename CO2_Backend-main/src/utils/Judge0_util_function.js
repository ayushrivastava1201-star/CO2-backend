const axios = require('axios');
require('dotenv').config();

const Batch = async ({language_id,MAIN_code,input,output}) => {

  

  const submission = input.map((stdin, idx) => ({
    language_id:language_id,
    source_code: MAIN_code,
    stdin: stdin,
    expected_output: output[idx]
  }));

  const options = {
    method: 'POST',
    url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
    params: {
      base64_encoded: 'false' //make code according to this
    },
    headers: {
      'x-rapidapi-key': process.env.X_RAPIDAPI_KEY,
      'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
      'Content-Type': 'application/json'
    },
    data: {
      submissions: submission
    }
  }; 
  
    try {
        const response = await axios.request(options);
        return response.data;  // Return the batch submission tokens
    } catch (error) {
        console.log('Judge0_util_function: '+error.message);
    }
  

  

}

module.exports = Batch;