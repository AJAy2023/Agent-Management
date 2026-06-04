const Agent = require("../models/agent");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const createAgent = async (req, res) => {
    try {
        const { name, email, mobile, password } = req.body;

        if (!name || !email || !mobile || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields.",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();


        const existingAgent = await Agent.findOne({
            email: normalizedEmail,
        });

        if (existingAgent) {
            return res.status(409).json({
                success: false,
                message: "Agent already exists with this email.",
            });
        }


        const hashPassword = await bcrypt.hash(password, 10);


        const newAgent = await Agent.create({
            name,
            email: normalizedEmail,
            mobile,
            password: hashPassword,
        });

        return res.status(201).json({
            success: true,
            message: "Agent created successfully.",
            agent: {
                _id: newAgent._id,
                name: newAgent.name,
                email: newAgent.email,
                mobile: newAgent.mobile,
            },
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal server error.",
            error: err.message,
        });
    }
};

// get  agent  
const getAgents = async (req, res) => {
  try {
    const agents = await Agent.find()
      .select("-password");

      console.log(agents.length)
    return res.status(200).json({
      success: true,
      message: "Agents fetched successfully",
      agents,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


//  agent/:id  
const getAgentById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid  id"
            });
        }
        //  find the  agent  
        const findAgent = await Agent.findById(id).select("-password");
        if (!findAgent) {
            return res.status(404).json({
                success: false,
                message: "Agent  not  found"
            });
        }
        return res.status(200).json({
            success: true,
            message: "agent fetched successfully",
            agent: findAgent
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}


// update  Agent  
const updateAgent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid id",
      });
    }

    const { name, email, mobile, password } = req.body;

    const updateData = {};

    if (name) {
      updateData.name = name;
    }

    if (mobile) {
      updateData.mobile = mobile;
    }

    if (email) {
      updateData.email = email.trim().toLowerCase();
    }

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedAgent = await Agent.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!updatedAgent) {
      return res.status(404).json({
        success: false,
        message: "Agent not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Agent updated successfully",
      agent: updatedAgent,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

const  deleteAgent = async(req, res)=>{
    try
    {
       const  {id} =  req.params;
        if(!mongoose.Types.ObjectId.isValid(id))
        {
            return res.status(400).json({
                success:false,
                message:"Invalid  id"
            });
        }
        const  deletedAgent   =  await Agent.findByIdAndDelete(id);
         if(!deletedAgent)
         {
            return res.status(404).json({
                success:false,
                message:"Agent  not  found"
            });
         }
         return res.status(200).json({
            success:true,       
            message:"Agent deleted successfully",
            agent:deletedAgent
         })
    }catch(err)
    {
        return res.status(500).json({
            success:false,
           message:"Internal server error"
        })
    }
}



module.exports = { 
 createAgent,
  getAgents,
  getAgentById,
  updateAgent,
  deleteAgent,
 };