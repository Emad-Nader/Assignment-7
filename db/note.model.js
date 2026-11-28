import { model, Schema } from 'mongoose';

const NoteSchema = new Schema({
  title: {
    type: String, required: true, validate: {
      validator: function (v) { return v !== v.toUpperCase() },
      message: 'Title should not be in uppercase'
    }
  },
  content: { type: String, required: true },
  userId: {
    type:Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true })

export const Note = model('Note', NoteSchema);