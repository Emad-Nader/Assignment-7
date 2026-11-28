import * as noteService from "./note.service.js";

export async function createNote(req, res, next) {
  try {
    await noteService.createNote(req.body, req.query.id);
    res.status(201).json({ message: "note created" });
  } catch (error) {
    next(error);
  }
}

export async function updateNote(req, res, next) {
  try {
    const note = await noteService.updateNote(
      req.params.id,
      req.body,
      req.query.userId,
    );
    res.status(200).json({
      message: "Updated",
      note,
    });
  } catch (error) {
    next(error);
  }
}

export async function replaceData(req, res, next) {
  try {
    const note = await noteService.replaceData(
      req.params.id,
      req.body,
      req.query.userId,
    );
    res.status(200).json({
      note,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateAllNotesTitle(req, res, next) {
  try {
    const result = await noteService.updateAllNotesTitle(
      req.query.userId,
      req.body.title,
    );
    res.status(200).json({
      message: "All note updates",
      result,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteNote(req, res, next) {
  try {
    const note = await noteService.deleteNote(req.params.id, req.query.userId);
    res.status(200).json({ message: "deleted", note });
  } catch (error) {
    next(error);
  }
}

export async function paginateSort(req, res, next) {
  try {
    const notes = await noteService.paginateSort(
      req.query.userId,
      req.query.page,
      req.query.limit,
    );

    res.status(200).json({ notes });
  } catch (error) {
    next(error);
  }
}

export async function getNoteById(req, res, next) {
  try {
    const note = await noteService.getNoteById(req.params.id, req.query.userId);
    res.status(200).json({
      note,
    });
  } catch (error) {
    next(error);
  }
}

export async function getNoteByContent(req, res, next) {
  try {
    const note = await noteService.getNoteByContent(
      req.query.content,
      req.query.userId,
    );

    res.status(200).json({ note });
  } catch (error) {
    next(error);
  }
}

export async function getNotesWithUser(req, res, next) {
  try {
    const notes = await noteService.getNotesWithUser(req.query.userId);

    res.status(200).json({ notes });
  } catch (error) {
    next(error);
  }
}

export async function aggregateNotes(req, res, next) {
  try {
    const notes = await noteService.aggregateNotes(
      req.query.userId,
      req.query.title,
    );

    res.status(200).json({ notes });
  } catch (error) {
    next(error);
  }
}

export async function deleteAllNotes(req, res, next) {
  try {
    const result = await noteService.deleteAllNotes(req.query.userId);

    res.status(200).json({
      message: "Notes deleted successfully",
      result,
    });
  } catch (error) {
    next(error);
  }
}