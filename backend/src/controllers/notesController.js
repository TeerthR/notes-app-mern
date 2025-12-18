export function getAllNotes(req,res){
    res.status(200).send("Notes fetched");
}

export function createNote(req,res){
    res.status(201).send("Note created succesfully")
}

export function updateNote(req,res){
    res.status(200).send("Note updated successfully");
}

export function deleteNote(req, res){
    res.status(200).send("Note deleted successfully");
}