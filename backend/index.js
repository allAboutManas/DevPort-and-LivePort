import express from "express";
import cors from "cors";


const app = express();

app.use(express.json());

app.use(cors({
    origin:"*"
}))



app.get("/", (req, res)=>{

res.json({message:"Code chal rha hai "})
})

const PORT = process.env.PORT || 8050;

app.listen(PORT, ()=>{
 
    console.log(`App is running on port, ${PORT}` )
})