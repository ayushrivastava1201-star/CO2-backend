const Validators = require('validatorjs');
const validator = require('validator');

function validate(data) {
    
    const rules = {
        first_name: 'required|string|min:3|max:20',
        email: 'required|string|email',
        password: 'required|string|min:6|max:30'
    };

    const validation = new Validators(data, rules);

    if (validation.fails()) {
        throw new Error('Email is required');
    }
    if(!validator.isStrongPassword(data.password)){
        throw new Error('Password must be at least 6 characters');
    }
    
}

module.exports = validate;