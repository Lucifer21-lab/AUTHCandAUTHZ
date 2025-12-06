const User = require('../Models/User');
const bcrypt = require('bcrypt');
require('dotenv').config();

exports.signup = async (req, res) => {
    try{
        // request ki body se data fetch krlo
        const {name, email, password, role} = req.body;
        // check kro ki kya user pahle se present hai ya nhi
        const existingUser = await User.find({email});
        //agr user pahle se present hai to response bhejdo
        if(existingUser){
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
        }

        // agr new user hai to password secure kro
        let hashedPassword;
        try{
            hashedPassword = await bcrypt.hash(password, 10);
        }catch(err){
            res.status(500).json({
                success:false,
                message:'Error while hashing the password',
            });
        }

        // hashing ke baad ab finally database mein entry create kro
        const user = await User.create({
            name, email, hashedPassword, role
        })

        return res.status(200).json({
            success: true,
            message: 'User created successfully',
            user,
        });
         
    }catch(err){
        console.error(err);
        res.status(500).json({
            success: false,
            message:"Error while creating the user"
        });
    }
};


exports.login = async (req, res) => {
    try{
        // request ki body se data fetch krlo
        const {email, password} = req.body;

        //check kro ki saari field filled hai ya nhi 
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "Fill all the data",
            })
        }

        // check kro kya email sign up hai ya nhi
        const user = await User.findOne({email});
        if(!user){
            return res.status(401).json({
                success:true,
                message: "User does not exist, Please sign up !"

            })
        }
        // email sign up hai and we are about to login 

        //create payload for generating JWT token
        const payload = {
            email:user.email,
            id: user._id,
            role: user.role,
        };

        //password verify kro 
        if(await bcrypt.compare(password, user.password)){
            //password matched aur JWT token generate kro.
            let token = jwt.sign(payload,
                                process.env.JWTTOKEN,
                                {
                                    expiresIn:"2h"
                                });
            user.token = token;
            user.password = undefined;
            
            res.status(202).json({
                success: true,
                message: "USer login successfully",
                user,
            })
        }else{
            ///password does not match
            return res.status(403).json({
                success: false,
                message: "Password does not match !!!"
            })
        }
    }catch(err){
        return res.staus(500).json({
            success: false,
            message:"Error while login !!!"
        });
    }
}