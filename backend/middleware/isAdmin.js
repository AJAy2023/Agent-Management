const  isAdmin  = async(req, res ,next)=>{
    try
    {
        if(!req.user)
        {
            return res.status(401).json({
                success:false,
                message:"Unauthorized user"
            });
        }
        if(req.user.role !== "admin")
        {
            return res.status(403).json({
                success:false,
                message:"Access denied. admin only "
            });
        }

        next();
    }catch(err)
    {
        return res.status(500).json({
            success:false,
            message:"Internal server error",
            error:err.message
        })
    }
}



module.exports = isAdmin