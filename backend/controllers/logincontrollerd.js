    import { DoctorModel } from "../db.js";
    import jwt from 'jsonwebtoken';

    const logindoc=async(req,res)=>{
        try {
            console.log("entered login");
            const{email,password}=req.body;

            const doctor=await DoctorModel.findOne({
                    attributes:["NMC_id", "email","password"],
                    where:{
                        email:email,
                    }
            })
            
            if(!doctor){
                console.log("Error retrieving doctor");
                return res.status(401).json("doctor not found");
            }
            if(password!=doctor.password){
                return res.status(402).json("password is incorrect");
            }
            let token;
            try{

                token=jwt.sign({email:doctor.email, password:doctor.password},
                    "your_secret_key",
                    {expiresIn:"1hr"}
                )
                res.cookie("token", token, { httpOnly: true, secure: true, sameSite: "Strict" });
                console.log("login successful");
                res.json({ message: "Login successful", token: token, NMC_id: doctor.NMC_id });

            }catch(err){
                res.status(402).json("error generating token!")
            }
        } catch(error) {
            console.error("Login controller error:", error);
            return res.status(500).json("Internal server error");
        }
    }
    export default logindoc;