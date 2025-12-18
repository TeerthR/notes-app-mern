import 'dotenv/config';

import express from "express"
import notesRoutes from "./routes/notesRoutes.js"

const app = express();

app.listen(5001, ()=>{
    console.log("Server started on PORT: 5001")
})

app.use("/api/notes", notesRoutes);

console.log(process.env.MONGO_URI);