import express from "express";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";
import { CreateCategoryController, UpdateCategoryController, categoryController, deleteCategory, singleCategoryController } from "../controllers/categoryController.js";

const router = express.Router();

//Router
//create category
router.post('/create-category', requireSignIn, isAdmin, CreateCategoryController)

//Update category
router.put('/update-category/:id', requireSignIn, isAdmin, UpdateCategoryController)

//getAll category
router.get('/get-category', categoryController)

//single category
router.get('/single-category/:slug', singleCategoryController)

//delete category
router.delete('/delete-category/:id', requireSignIn, isAdmin, deleteCategory)

export default router;
