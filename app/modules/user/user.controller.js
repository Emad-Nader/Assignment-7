import * as userService from "./user.service.js";

// Q1
export async function signUp(req, res, next) {
  try {
    await userService.signUp(req.body);
    res.status(201).json({ message: "user added successfuly" });
  } catch (error) {
    next(error);
  }
}
// Q2
export async function login(req, res, next) {
  try {
    await userService.login(req.body);
    res.status(201).json({ message: 'user logged in  successfully' });
  } catch (error) {
    next(error);
  }
}
 // Q3
export async function updateInfo(req, res, next) {
  try {
    await userService.updateInfo(req.body, req.params.id);
    res.status(200).json({
      message:'user updated'
    })
  } catch (error) {
    next(error)
  }
}
// Q4
export async function deleteUser(req, res, next) {
  try {
    await userService.deleteUser(req.params.id);
    res.status(201).json({
      message:'user deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}

// Q5
export async function getUserData(req, res, next) {
  try {
    const user = await userService.getUserData(req.params.id);
    res.status(200).json(user);
  } catch (error) {
    next(error)
  }
}