import { NextFunction, Request, Response } from "express";
import { successResponse } from "../models/responseModel";
import * as inventoryService from "../services/inventoryService"

/**
 * GET /api/v1/products
 * Retrieve all products in the database
 * validate required fields
 */
export const getAllEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // get all events
        const inventory = await inventoryService.getAllInventory();
        // count the number of events in the database
        const totalCount = inventory.length;
        res.status(200).json(successResponse(inventory, "Succesfully retreived", totalCount));
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * GET /api/v1/products/:id
 * retreive a specific products by its id
 */
export const getInventoryById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = String(req.params.id);
        const inventory = await inventoryService.getInventoryById(id);

        res.status(200).json(successResponse(inventory, "Inventory retrieved successfully"));
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * POST /api/v1/products
 * create a new product
 */
export const createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const product = await inventoryService.createInventory(req.body);
        res.status(201).json(successResponse(product, "Product created succesfully"));
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * PUT /api/v1/products/:id
 * update a specific products by its id
 */
export const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = String(req.params.id);

        const product = await inventoryService.updateInventory(id, req.body);
        res.status(200).json(successResponse(product, "Product updated succesfully"));
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * DELETE /api/v1/products/:id
 * delete a specific product by its id
 */
export const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = String(req.params.id);

        const product = await inventoryService.deleteInventory(id);
        res.status(200).json(successResponse(product, "Product deleted succesfully"));
    } catch (error: unknown) {
        next(error);
    }
};
