import "dotenv/config"

import express from "express"
import * as db from "./config/db.js";
import notesRoutes from "./routes/notesRoutes.js"

const app = express();

db.connectDB();

app.use(express.json);
app.use("/api/notes", notesRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, ()=>{
    console.log("Server started")
})
