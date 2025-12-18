import express from "express"
import notesRoutes from "./routes/notesRoutes.js"

const app = express();

app.listen(5001, ()=>{
    console.log("Server started on PORT: 5001")
})

app.use("/api/notes", notesRoutes);

// mongodb+srv://teerthrupareliya_db_user:teerth73@cluster0.7mp4s57.mongodb.net/?appName=Cluster0