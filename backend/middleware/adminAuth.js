// import jwt from "jsonwebtoken";

// const adminAuth = async (req , res , next) => {

//     try {
//         const {token} = req.header
//         if(!token){
//             return res.json({success:false,message:"Not Authorized Login Again"})
//         }
//         const token_decode = jwt.verify(token,process.env.JWT_SECRET);
//         if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
//             return res.json({success:false , message:"Not Authorized Login Again"})
//         }
//         next()
//     } catch (error) {
//         console.log(error);
//         res.json({success:false , message:error.message})

//     }
// }

//     export default adminAuth;



import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
    console.log("adminAuth middleware chal gaya");
  try {
    // 1. Get Authorization header
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.json({ success: false, message: "Not Authorized Login Again" });
    }

    // 2. Extract token after "Bearer "
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.json({ success: false, message: "Not Authorized Login Again" });
    }

const decoded = jwt.verify(token, process.env.JWT_SECRET);
console.log("Decoded token:", decoded);
console.log("Env Email:", process.env.ADMIN_EMAIL);

if (decoded.email !== process.env.ADMIN_EMAIL) {
  return res.json({ success: false, message: "Not Authorized Login Again" });
}

    req.user = decoded;
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export default adminAuth;
