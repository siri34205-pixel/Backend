import Expense from "../models/Expense.js";
export const creatExpence=async(req,res)=>{
    try {
        const {title,amount,category}=req.body;
        const newExpense=await Expense.create({
            title:title,
            amount:amount,
            category: category
        })
        res.json({
            messege:"data inserted syccessfully",
            success:true
        })
    } catch (error) {
        console.log(error)
        res.json({
            messege:error,
            success:false
        })
    }
}
export const displayData=async(req,res)=>{
    try {
        const expenseData=await 
        Expense.find();
         res.json({
            messege:"data displayed syccessfully",
            success:true,
            data:expenseData
        })
    } catch (error) {
          console.log(error)
         res.json({
            messege:"data cannot be displayed ",
            success:false
         })
        }
}

export const singleView=async(req,res)=>{
    try {
        const id=req.params.id
        const user=await Expense.findById(id);
        res.json({
            success:true,
            message:"I got the data",
            data:user
        })
    } catch (error) 
     {
        res.json({
            success:false,
            message:"I got error",
        })
     }
        
}
export const deleteData=async(req,res)=>{
    try {
        const id=req.params.id
        const out=await Expense.findByIdAndDelete(id);
        res.json({
            success:true,
            message:"Data deleted",
        })
    } catch (error) 
     {
        res.json({
            success:false,
            message:"Cannot delete data",
        })
     }
        
}
export const updateData= async(req,res)=>{
    try {
        const id=req.params.id;
        const {title,amount,category}=req.body;
        const newData=await Expense.findByIdAndUpdate(id,req.body,{new:true});
        res.json({
            messege:"data updateed syccessfully",
            success:true
        })
    } catch (error) {
        console.log(error)
        res.json({
            messege:"Data cannot be updated",
            success:false
        })
    }
}



