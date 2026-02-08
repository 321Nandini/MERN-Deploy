// import jwt from "jsonwebtoken";
// import User from "../models/User.js";

// const protectRoute = async (req, res, next) => {
//   try {
//     // 1️⃣ Get token from header
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).json({ error: "No token, authorization denied" });
//     }

//     const token = authHeader.split(" ")[1];

//     // 2️⃣ Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // 3️⃣ Fetch user from DB
//     const user = await User.findById(decoded.userId).select("-password");

//     if (!user) {
//       return res.status(401).json({ error: "User not found" });
//     }

//     // 4️⃣ Attach user to request
//     req.user = await User.findById(decoded.userId);
//     console.log(req.user);
    

//     next();
//   } catch (error) {
//     console.error("JWT ERROR ❌", error.message);
//     res.status(401).json({ error: "Token is not valid" });
//   }
// };

// export default protectRoute;


import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protectRoute = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user; // ✅ THIS IS CRITICAL
    next();
  } catch (err) {
    console.error("JWT ERROR:", err);
    res.status(401).json({ message: "Invalid token" });
  }
};

export default protectRoute;
