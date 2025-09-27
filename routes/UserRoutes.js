import express from 'express';
import { createUser, loginUser, currentUser } from '../controllers/userController.js';
import validateToken from '../middleware/validateTokenHandler.js';

const userRouter = express.Router();

userRouter.post('/register', createUser);
userRouter.post('/login', loginUser);
userRouter.get('/current', validateToken, currentUser);

export default userRouter;