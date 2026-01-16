import express from "express"
import * as controller from "../controllers/notesController.js"

const router=express.Router();

router.get("/",controller.getAllNotes)

router.post("/",controller.createNote)

router.put("/:id",controller.updateNote)

router.delete("/:id",controller.deleteNote)

export default router;