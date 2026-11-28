import { User } from '../../../db/user.model.js';

export async function findUserByEmail(email) {
  const user = await User.findOne({ email: email });
  return user;
}

export async function createUser(data) {
  const { insertedId } =  await User.insertOne(data);
  return insertedId;
}


export async function findById(id) {
  return await User.findById(id);
}


export async function updateInfo(data,id) {
  await User.updateOne({ _id: id }, { $set: data });
}

export async function deleteUser(id) {
  await User.deleteOne({ _id: id });
}