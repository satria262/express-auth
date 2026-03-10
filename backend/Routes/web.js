import express from 'express';
import * as registerController from '../Controller/Auth/registerController.js'
import * as loginController from '../Controller/Auth/loginController.js'
import * as authController from '../Controller/Auth/authController.js'
import * as productController from '../Controller/productController.js'
import { auth } from '../Middleware/authMiddleware.js'
import User from '../Models/User.js';

const router = express.Router()

router.post('/api/register', registerController.store)
router.post('/api/login', loginController.index)
router.post('/api/products/create', productController.store)
router.post('/api/products/:id/edit', productController.update)
router.post('/api/products/:id/delete', productController.destroy)
router.get('/api/user', auth, authController.index)
router.get('/api/products', productController.index)

export default router