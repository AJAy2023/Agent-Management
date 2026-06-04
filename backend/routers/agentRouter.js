const express =  require("express");
const router  = express.Router();
const  { createAgent, getAgents,getAgentById,updateAgent,deleteAgent,} =  require("../controllers/agentController");
const  verifyUser = require("../middleware/verifyUser");
const  isAdmin = require("../middleware/isAdmin");



router.post("/", verifyUser, isAdmin, createAgent);

router.get("/", verifyUser, isAdmin, getAgents);

router.get("/:id", verifyUser, isAdmin, getAgentById);

router.put("/:id", verifyUser, isAdmin, updateAgent);

router.delete("/:id", verifyUser, isAdmin, deleteAgent);


module.exports = router;