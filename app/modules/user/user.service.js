import * as userRepo from './user.repo.js';

export async function signUp(data) {
  const userExists = await userRepo.findUserByEmail(data.email);
 
  if (userExists) throw new Error ('User already exists');
  const userId = await userRepo.createUser(data);
  return userId;
 
}

export async function login(data) {
  const user = await userRepo.findUserByEmail(data.email);
  if (user.password !== data.password) throw new Error('invalid email or password');
  return user;
}


export async function updateInfo(data, id) {
  const user = await userRepo.findById(id);
  if (data.email) {
    const emailExists = await userRepo.findUserByEmail(data.email);

    if (emailExists && emailExists._id.toString() !== id) {
      throw new Error('You have no access on this email');
    }
  }
  delete data.password;

  await userRepo.updateInfo(data, id);
}


export async function deleteUser(id) {
  const user = await userRepo.findById(id);
  if (!user) throw new Error('user not found');
  await userRepo.deleteUser(id);
}


export async function getUserData(id) {
  const user = await userRepo.findById(id);
  if (!user) throw new Error('user not found');
  return user;
}