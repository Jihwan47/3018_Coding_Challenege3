import express from "express";
import { validateRequest } from "../middleware/inventoryMiddleware";
import * as inventoryController from "../controllers/inventoryController";
import { postSchemas } from "../validation/postSchemas";

const router = express.Router();

// Create post - validates body only
router.post("/products", validateRequest(postSchemas.create), inventoryController.createProduct);

// Get all post - validates params and optional query
router.get("/products", validateRequest(postSchemas.getById), inventoryController.getAllEvent);

// Get single post - validates params and optional query
router.get("/products/:id", validateRequest(postSchemas.getById), inventoryController.getInventoryById);

// Update post - validates both params and body
router.put("/products/:id", validateRequest(postSchemas.update), inventoryController.updateProduct);

// Delete post - validates params only
router.delete("/products/:id", validateRequest(postSchemas.delete), inventoryController.deleteProduct);

export default router;