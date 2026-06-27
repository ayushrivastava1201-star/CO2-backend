

const send_result = (req,res)=>{
    res.send(req.judgeResult);
}

module.exports = send_result;