import mongoos from"mongoose";
const { Schema } =mongoos
const expense=new Schema(
    {
        title:{
            type:String
        },
        amount:{
            type:Number
        },
        category:{
            type:String
        }
    },
    {
        timestamps:true
    }
)
export default mongoos.model("Expense",expense)