const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  // 1. Request Header se Authorization value check karna
  const authHeader = req.header("Authorization");
  
  // Bearer token check (Bearer <token>)
  const token = authHeader && authHeader.startsWith("Bearer ") 
    ? authHeader.split(" ")[1] 
    : authHeader;

  // 2. Agar token nahi mila toh request blocks
  if (!token) {
    return res.status(401).json({ message: "No token provided, authorization denied." });
  }

  try {
    // 3. Token verify karein process.env.JWT_SECRET se
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "mysecretkey");
    
    // 4. Controller ke standard signature { id: user._id } ke sath match karna
    // req.user = { id: '...' } set hoga taaki controller/routes easily fetch kar sakein
    req.user = decoded;
    
    next(); // Next middleware/route execute karein
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

module.exports = authMiddleware; // Default export standard
