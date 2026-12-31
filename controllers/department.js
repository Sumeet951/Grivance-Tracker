const Complaint=require("../models/complaint.js");
const department=require("../models/department.js");
module.exports.searchdepartment=async (req, res) => {
  const searchQuery = req.query.q;

  try {
    const complaints = await department.find({
      departmentname: { $regex: searchQuery, $options: 'i' } // Case-insensitive search
    });
    console.log(complaints);
    res.render('./search.ejs', { complaints });
  } catch (err) {
    console.error(err);
    res.render('./search.ejs', { complaints: [] });
  }
}
module.exports.createdepartment=async(req,res)=>{
    try{
        const departmentdata=req.body;
    const departments=new department(departmentdata);
    await departments.save();
    return res.status(200).json({
        success:true,
        message:'Department Added Succesfully',
        department:departments
    });
    }
    catch(e){
       return  res.status(500).json({
            success:false,
            message:'Department Added UnSuccesfully',    
        });
    }
}
module.exports.updatedepartment=async(req,res)=>{
   try{
    const updatedId=req.params.id;
    const updatedbody=req.body;
    const updatedData=await department.findByIdAndUpdate(updatedId,updatedbody,{new:true,runValidators:true});
    if(!updatedData){
       return res.status(400).json({
           success:false,
           message:"Department Not Found"
       })
    }
    res.status(200).json({
       success:true,
       message:"Department Found",
       updatedData
    });
   }
   catch(err){
    return res.status(400).json({
        success:false,
        message:`${err}`
    })
   }


}
module.exports.deletedepartment=async(req,res)=>{
    try{
        const departmentId=req.params.id;
    const departmentData=await department.findByIdAndDelete(departmentId);
    if(!departmentData){
        return res.status(400).json({
            success:false,
            message:"Department Not Found"
        })
    }
    return res.status(200).json({
        success:true,
        message:"Department Deleted Successfully",
        departmentData

    })
    }
    catch(err){
        return res.status(400).json({
            success:false,
            message:`${err}`
        })
    }

}
module.exports.onedepartmentfetch=async(req,res)=>{
  try{
    const departmentId=req.params.id;
    const departmentData=await department.findById(departmentId);
    if(!departmentData){
        return res.status(500).json({
            success:false,
            message:"department Not Exist"
        })
    }
    return res.status(200).json(({
        success:true,
        message:"Department Exist",
        departmentData
    }))
  }
  catch(e){
    return  res.status(500).json({
        success:false,
        message:`${e}`,    
    });

  }
}



module.exports.alldepartmentfetch=async(req,res)=>{
    try{
    const departmentData=await department.find({});
 res.status(200).json({
    success:true,
    message:"All departmentdata Fetch succesfully",
    department:departmentData
 })
    }
    catch(e){
        res.status(500).json({ error: 'Failed to fetch complaints' });
    }

}
module.exports.renderdepartmentInformation=async(req,res,next)=>{
    res.render('./departmentinformation.ejs')
}
