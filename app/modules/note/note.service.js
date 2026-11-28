import * as noteRepo from "./note.repo.js";

export async function createNote(data, id) {
  const noteData = {
    ...data,
    userId: id,
  };
  await noteRepo.createNote(noteData);
}

export async function updateNote(noteId, data, userId) {
  const noteExists = await noteRepo.findNoteById(noteId);
  if (!noteExists) throw new Error("Note not found");
  if (noteExists.userId.toString() !== userId)
    throw new Error("You are not the owner");
  const note = await noteRepo.updateNote(noteId, data);
  return note;
}

export async function replaceData(noteId, data, userId) {
  const noteExists = await noteRepo.findNoteById(noteId);
  if (!noteExists) throw new Error("Note not found");
  if (noteExists.userId.toString() != userId)
    throw new Error("You are not the owner");
  const note = await noteRepo.updateNote(noteId, data);
  return note;
}

export async function updateAllNotesTitle(userId, title) {
  const result = await noteRepo.updateAllNotes(userId, title);
  if (result.matchedCount === 0) throw new Error("No note found");
  return result;
}

export async function deleteNote(noteId, userId) {
  const note = await noteRepo.findNoteById(noteId);
  if (!note) throw new Error("note dose not exists");
  if (note.userId.toString() !== userId)
    throw new Error("You are not the owner");
  await noteRepo.deleteNote(noteId);
  return note;
}

export async function paginateSort(userId, page, limit) {
  page = Number(page) || 1;
  limit = Number(limit) || 3;
  if (page < 1 || limit < 1) throw new Error("invalid page or limet");
  const note = await noteRepo.paginateSort(userId, page, limit);
  return note;
}

export async function getNoteById(noteId, userId) {
  const note = await noteRepo.findNoteById(noteId);
  if (!note) throw new Error("note not found");
  if (note.userId.toString() != userId)
    throw new Error("you are not the owner");
  return note;
}

export async function getNoteByContent(content, userId) {
  const note = await noteRepo.getNoteByContent(content, userId);
  if (!note) throw new Error("note not found");
  return note;
}

export async function getNotesWithUser(userId) {
  const notes = await noteRepo.getNotesWithUser(userId);

  return notes;
}

export async function aggregateNotes(userId, title) {
  return await noteRepo.aggregateNotes(userId, title);
}

export async function deleteAllNotes(userId) {
  return await noteRepo.deleteAllNotes(userId);
}