
import bcrypt from "bcryptjs";
import connect from '../../../lib/dbconnect';
const userColl=connect('userColl')

export async function POST(req,res){
  try {
      const body=await req.json();
    const  {name,email,password,role,photo}=body;
    if(!name || !email || !password ||!role || !photo){
        return new Response(JSON.stringify({error:"All fields are required",success:false}),{status:400})
    }
      
    const exitUser=await userColl.findOne({email:email});

    if(exitUser){
        
        return new Response(JSON.stringify({message:"User already exists",sucess:false}),{status:400})
    }


     

const hashedPassword = await bcrypt.hash(password, 10);
     body.password=hashedPassword
 
    const result=await userColl.insertOne(body);

    if(result.insertedId){
        return new Response (JSON.stringify({message:'Your account has been created successfully!',success:true}),{status:201})
    }
  } catch (error) {
    console.log("🔥 ERROR:", error);
    return new Response(JSON.stringify({error:"Internal Server Error",success:false}),{status:500})
  }


    
}



