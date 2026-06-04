const express  = require("express");
const app  = express();
require("dotenv").config();
const  connectDB = require("./config/db");
const cors =  require("cors");
const auth  = require("./routers/authRouter");
const  agentRoutes =  require("./routers/agentRouter");
const fileSystem  =  require("./routers/uploadRouter");
const  tasks =  require("./routers/taskRouter");
connectDB();

app.use(express.json());
app.use(cors());
const PORT = process.env.PORT|| 6000

app.get('/' , (req, res)=>{
    res.send("hello world..!!");
})


app.use('/api',  auth);
app.use("/api/agents", agentRoutes);
app.use("/api/file" ,fileSystem)
app.use("/api/tasks",  tasks);
app.listen(PORT , ()=>{
    console.log(`the server  is  running  on the  port : ${PORT}`);
})