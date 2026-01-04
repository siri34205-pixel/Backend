import express from "express";
import mongoConnection from "./Db.js";
import cors from "cors";
import expenseRout from "./routs/expenseRout.js";
const app = express();
app.use(express.json())
app.use(cors())
app.get('/test',(req,res)=>{
 res.send("It is a Back-End of the project")
})
const Port= 5000
app.use('/Expense',expenseRout)
app.listen(Port,()=>{
    console.log("Back end code is running")
})
mongoConnection();