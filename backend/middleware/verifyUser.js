const jwt = require("jsonwebtoken");
require("dotenv").config();

const verifyUser = async (req, res, next) => {
  const headers = req.headers?.authorization;

  if (!headers || !headers.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized user. Please login"
    });
  }

  const token = headers.split(" ")[1];

  try {
    const decode = jwt.verify(token, process.env.JWT_TOKEN);

    req.user = decode;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};

module.exports = verifyUser;