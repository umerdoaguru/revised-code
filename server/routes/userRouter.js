import express from 'express'
import {getUser}  from '../controllers/userController.js';



const router = express.Router();

router.get('/user-data',getUser);

export default router;