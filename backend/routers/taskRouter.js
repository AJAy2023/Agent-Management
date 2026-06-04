const  express =  require("express");
const router  =  express.Router();
const  isAdmin =  require("../middleware/isAdmin");
const  verifyUser =  require("../middleware/verifyUser");
const  getTasks =  require("../controllers/taskController");

router.get("/", verifyUser, isAdmin, getTasks);



module.exports = router;


