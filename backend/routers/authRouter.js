const express =  require("express");
const  router =  express.Router();
const  {register , login} = require("../controllers/authController");
const  verifyUser = require("../middleware/verifyUser");
const  isAdmin =  require("../middleware/isAdmin");
router.post('/register' , register);
router.post('/login',  login);


router.get('/me', verifyUser , (req, res)=>{
    res.send("welcome to  dashboard..!!");
})

router.get('/admin', verifyUser , isAdmin, (req,res)=>{
    res.send("welcome to admin  page!");
} )
module.exports = router