import { Note } from "../../../db/note.model.js";
import mongoose from "mongoose";

export async function createNote(data) {
  const { insertedId } = await Note.create(data);
  return insertedId;
}

export async function findNoteById(noteId) {
  const note = await Note.findById(noteId);
  return note;
}

export async function updateNote(noteId, data) {
  const note = await Note.findByIdAndUpdate(noteId, { $set: data });
  return note;
}

export async function updateAllNotes(userId, title) {
  return await Note.updateMany(
    { userId },
    {
      $set: { title },
    },
  );
}

export async function deleteNote(noteId, userId) {
  return await Note.findByIdAndDelete(noteId);
}

export async function paginateSort(userId, page, limit) {
  return await Note.find({ userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);
}

export async function getNoteByContent(content, userId) {
  return await Note.findOne({ content, userId });
}

export async function getNotesWithUser(userId) {
  return await Note.find({ userId })
    .select("title userId createdAt")
    .populate("userId", "email");
}
export async function aggregateNotes(userId, title) {
  const pipeline = [
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        ...(title && { title: { $regex: title, $options: "i" } }),
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $project: {
        title: 1,
        content: 1,
        createdAt: 1,
        user: {
          name: "$user.name",
          email: "$user.email",
        },
      },
    },
  ];

  return await Note.aggregate(pipeline);
}

export async function deleteAllNotes(userId) {
  return await Note.deleteMany({ userId });
}