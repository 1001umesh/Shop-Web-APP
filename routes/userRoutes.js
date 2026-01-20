import express from 'express'
import { notAllowed } from '../utils/notAllowed.js';
import { loginUser, registerUser } from '../controller/userController.js';
import { userfileCheck } from '../middleware/userFileCheck.js';
import { loginSchema, registerSchema,validator } from '../utils/validator.js';
import { checkUser } from '../middleware/checkUser.js';

const router=express.Router();
router.route('/login').post(checkUser,validator.body(loginSchema),loginUser).all(notAllowed)
router.route('/register').post(validator.body(registerSchema),userfileCheck,registerUser).all(notAllowed)


export default router;