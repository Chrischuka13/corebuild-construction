require("dotenv").config()
const express = require("express")
const app = express()
const cors = require("cors")
const PORT = process.env.PORT || 6000
const mongoose = require("mongoose")
const router = require("./routes/FormRoute")


app.use(cors())
app.use(express.json())
app.use("/", router)
app.get('/', (req, res)=>{
    res.send('Server running')
})

const startServer = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        app.listen(PORT, ()=>{
            console.log(`server is on port ${PORT}`);
            
        })
    } catch (error) {
        console.log(error);
        
    }
}
startServer()