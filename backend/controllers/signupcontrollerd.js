import {DoctorModel} from "../db.js";

const signup=async(req,res)=>{
    console.log("you have entered signup")
    try {
        const {NMC_id,name,email,contact,password}=req.body;
        
        if(!NMC_id || (typeof NMC_id === 'string' && NMC_id.trim() === "")){
           return res.status(402).json({message:"ID not verified "});
        }

        const parsedNmcId = parseInt(NMC_id);
        if (isNaN(parsedNmcId) || parsedNmcId < 1 || parsedNmcId > 2147483647) {
            return res.status(400).json({ message: "NMC ID must be a valid number between 1 and 2147483647" });
        }

        // Check if NMC ID is already registered
        const existingDoctorNmc = await DoctorModel.findOne({ where: { NMC_id: parsedNmcId } });
        if (existingDoctorNmc) {
            return res.status(400).json({ message: "Doctor with this NMC ID is already registered" });
        }

        // Check if Email is already registered
        if (email) {
            const existingDoctorEmail = await DoctorModel.findOne({ where: { email } });
            if (existingDoctorEmail) {
                return res.status(400).json({ message: "Email is already registered" });
            }
        }

        const sign=await DoctorModel.create({
            NMC_id: parsedNmcId,
            name,
            email,
            contact,
            password
        })
        console.log(sign.patients);
        return res.status(202).json("doctor table updated!");
    } catch(err) {
        console.error("Doctor signup error:", err);
        return res.status(500).json({ message: err.message || "Failed to update doctor table" });
    }
}

export default signup;