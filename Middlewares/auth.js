const jwt = require('json-web-token');
require('dotenv').config();

exports.auth = (req, res, next) => {
    try{
        // jwt token nikal kr laao
        const JWTToken = req.body.token;
        // agr token generated hi nhi hai to response bhej denge
        if(!JWTToken){
            return res.status(401).json({
                success:false,
                message:"JWT token missing",
            })
        } 
        try{
            // agr token hai to verify kro
            const decode = jwt.verify(JWTToken, process.env.JWTSECRET);
            console.log(decode);
            req.user = decode;
        }catch(err){
            return res.status(401).json({
                success:false,
                message:"JWT verification failed !!!",
            })
        }
        next();
    }catch(err){
        return res.status(401).json({
            success: true,
            message: "Authentication Failed !!!"
        })
    }
}

// Authorization for student and admin role

exports.isStudent = (req, res, next) => {
    try{
        if(req.user.role !== "Student"){
            return res.status(401).json({
                success: false,
                message: "Wrong access !!! It is a protected route for Students."
            });
        }
        next();
    }catch(err){
        return res.status(401).json({
            success: false,
            message: "Authorisation for Students failed !!!"
        })
    }
}

exports.isAdmin = (req, res, next) => {
    try{
        if(req.user.role !== "Admin"){
            return res.status(401).json({
                success: false,
                message: "Wrong access !!! It is a protected route for Students."
            });
        }
        next();
    }catch(err){
        return res.status(401).json({
            success: false,
            message: "Authorisation for Admin failed !!!"
        })
    }
}