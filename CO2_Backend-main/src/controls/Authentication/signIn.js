const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../../models/user_schema');

const signIn = async(req,res)=>{

    try{
        const {email,password} = req.body;

        if(!email||!password){
            res.status(400).send({ message: 'Email and password are required' });
        }

        const user = await User.findOne({ email });
        if(!user){
            res.status(401).send({ message: 'Invalid credentials' });
        }
  
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
        res.status(401).send({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ uid: user.uid, email: user.email }, process.env.JWT_SECRET, {
        expiresIn: '1d'
        });

        
        res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        res.status(200).json({
        message: 'Signed in successfully',
        user: {
            uid: user.uid,
            email: user.email,
            first_name: user.first_name
        }
        });
        
    }catch(err){
        
        res.status(400).json(err)
    }
}

module.exports = signIn;