const mongoose = require('mongoose')

const personSchema= new mongoose.Schema({
    name :{
        type: String,
        required: true,
    },
    age : {
        type : Number,
        required : true,
    },
    favoriteFood :[String],
})
const personModel= mongoose.model('Personne', personSchema)

module.exports = personModel