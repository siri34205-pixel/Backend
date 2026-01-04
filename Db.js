import mongoos from"mongoose";
const mongo_URL="mongodb+srv://siri34205_db_user:Siri2728@cluster0.nv75ned.mongodb.net/"
const mongoConnection=()=>{
    try {
        const connection=mongoos.connect(mongo_URL);
        console.log("Database is connected")
    } catch (error) {
        // console.log("Error in the data base")
        console.log(error)
    }
}
export default mongoConnection;