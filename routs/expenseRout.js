import  {creatExpence,displayData,singleView,deleteData,updateData}  from "../controller/expenditure.js";
import express from "express";
const router=express.Router();
router.post('/add',creatExpence);
router.get('/view',displayData);
router.get("/display/:id",singleView)
router.delete("/delete/:id",deleteData)
router.put("/update/:id",updateData)
export default router;
