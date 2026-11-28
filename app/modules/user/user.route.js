import { Router } from 'express';
import * as userController from './user.controller.js'

export const userRouter = Router();

userRouter.post('/signup', userController.signUp);
userRouter.post('/login', userController.login);
userRouter.patch('/:id', userController.updateInfo);
userRouter.delete('/:id', userController.deleteUser);
userRouter.get('/:id', userController.getUserData);
