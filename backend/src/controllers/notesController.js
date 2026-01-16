import Note from "../models/Note.js"

export async function getAllNotes(req,res){
    try{
        const notes = await Note.find();
        res.status(200).json(notes);
    }catch(error){
        console.log("Error in getAllNotes controller: ", error);
    }
}

export async function createNote(req,res){
    try{
        const {title,content} = req.body;
        const newNote = new Note({title,content});
        await newNote.save();
        res.status(201).json({message: "Note created successfully"});
    }catch(error){
        console.log("Error in createNote controller: ", error);
    }
}

export function updateNote(req,res){
    try{
        
    }catch(error){

    }
}

export function deleteNote(req, res){
    res.status(200).send("Note deleted successfully");
}