const  User  = require("../models/user");
const  bcrypt  =  require("bcrypt");
const  validator  = require("email-validator");

const  generateAccessToken =  require("../utils/token");

const  register  = async (req , res) =>{
    try
    {
    const  {username ,  email  ,password} = req.body;
const normalizedEmail = email.trim().toLowerCase();
    if(!username || !email  ||  !password){
        return res.status(400).json({
            success:false,
            message:'Please  fill all the required  fields..'
        });
    }

    if(!validator.validate(normalizedEmail))
    {
            return res.status(400).json({
                success:false,
                message:"Please check email formate..!!"
            });
    }

    //  user exist  or  not  
  const  userExist  =  await  User.findOne({email : normalizedEmail});
  if(userExist)
  {
     return res.status(409).json({
        success:false,
     message:'Email already exists..!!'
     });
  }
   const  hashPassword  =  await  bcrypt.hash(password , 10);
 //  if  not  then  create the user  
    
    const  newUser  = await User.create({
        username : username,
        email: normalizedEmail, 
        password:hashPassword,
    });
     const  accessToken  =  await generateAccessToken(newUser);
     return res.status(201).json({
        success:true,
        message : "user  registered  successfully",
         accessToken : accessToken
     })
    }catch(err)
    {
        return res.status(500).json({
            success:false,
            message:"Internal server error",
            error:err.message
        })
    }
}



// login  

const  login  = async  (req, res)=>{
    try
    {
        const  {email , password }  =  req.body;
       const normalizedEmail = email.trim().toLowerCase();
        if(!email ||  !password)
        {
            return res.status(400).json({
                success:false,
                message:"Please fill all  the  required fields"
            });
        }
         if(!validator.validate(normalizedEmail)){
            return res.status(400).json({
                success:false,
                message:'Please Check email formate..!!'
            });
         }
         //  user  exist or  not 
         const existingUser =  await User.findOne({email:normalizedEmail});
         if(!existingUser)
            {
                return res.status(404).json({
                    success:false,
                    message:'User  not  found..Please  do  register'
                });
            } 
         //  check the password 
         const  isMatch  = await  bcrypt.compare(password , existingUser.password)
         if(!isMatch)
         {
            return res.status(400).json({
                success:false,
                message:"Please check  your  password"
            });
         }
         // generate the  token
         const  accessToken = await generateAccessToken(existingUser);
         // return the  response  
         return res.status(200).json({
            success:true,
            message:" user loggedIn  successfully",
            accessToken : accessToken
         })
    }catch(err)
    {
        return res.status(500).json({
            success:false,
            message:"Internal server error",
            error : err.message
        })
    }
}

module.exports = {register , login}