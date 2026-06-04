const  jwt  =  require("jsonwebtoken");
require("dotenv").config();

function  generateAccessToken(user){

    return jwt.sign({_id : user._id , role : user.role}, (process.env.JWT_TOKEN),{expiresIn : "1d"} )
}


module.exports = generateAccessToken;
