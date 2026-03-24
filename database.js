const mongoose = require('mongoose');
require("dotenv")
// const uri = process.env.MONGO_URI
const uri = `mongodb://${process.env.SERVER}:${process.env.PORT}/${process.env.DB}`
console.log(uri)
class Database {
    constructor(){
        this._connect()
    }
    _connect(){
        mongoose.connect(uri).then(()=> {
            console.log("database connection successfully")
        } )
        .catch((err)=> {
            console.error("connection failed :", err)
        })
    }

}


module.exports = new Database() 