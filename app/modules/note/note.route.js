import { Router } from 'express'
import * as noteController from './note.controller.js'

export const noteRouter = Router();

noteRouter.post('/', noteController.createNote);
noteRouter.patch('/all', noteController.updateAllNotesTitle);
noteRouter.get("/note-by-content", noteController.getNoteByContent);
noteRouter.get("/note-with-user", noteController.getNotesWithUser);
noteRouter.get("/aggregate", noteController.aggregateNotes);
noteRouter.patch('/:id', noteController.updateNote);
noteRouter.put('/:id', noteController.replaceData);
noteRouter.delete("/deleteNote/:id", noteController.deleteNote);
noteRouter.get("/paginate-sort", noteController.paginateSort);
noteRouter.get('/:id', noteController.getNoteById);
noteRouter.delete("/", noteController.deleteAllNotes);