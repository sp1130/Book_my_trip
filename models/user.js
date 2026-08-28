const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;


const userSchema = new Schema({
    email:{
        type:String,
        required:true
    }
});


userSchema.plugin(passportLocalMongoose); //( user name hashing, salting that is adding @ in pass and all done by passportlocal miongooose)
module.exports = mongoose.model('User', userSchema);