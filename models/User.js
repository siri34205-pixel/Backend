import mongoos from"mongoose";
const {Schema}=mongoos;
const userSchema=new Schema(
    {
        name:{
            type:String
        },
        email:{
            type:String
        },
        phone:{
            type:Number
        }
    }
)
export default mongoos.model("User",userSchema)