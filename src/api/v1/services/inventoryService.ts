import { INVENTORY, POST } from "../models/postModel";
import * as inventoryRepository from "../repository/firestoreRepository"


export const createInventory = async (inventory: POST): Promise<INVENTORY> => {

    // create new inventory item
    // using partial<T> so that other than required fields, all properties become optional
    // such as createdAt and updateAt
    const newInventory: Partial<INVENTORY> = {
        name: inventory.name,
        sku: inventory.sku,
        quantity: inventory.quantity,
        price: inventory.price,
        category: inventory.category,
        createdAt: new Date(),
        updatedAt: new Date()
    }

    // create inventory in the data base and return the new inventory id
    const newInventoryId = await inventoryRepository.createDocument("inventory", newInventory);
    // fetches the newly created inventory from the database
    const dbDocument = await inventoryRepository.getDocumentById("inventory", newInventoryId);
    // save the fetched data from firebase in Inventory format
    const savedData = dbDocument?.data() as INVENTORY;

    // return api response format
    return {
        id: newInventoryId,
        name: savedData.name,
        sku: savedData.sku,
        quantity: savedData.quantity,
        price: savedData.price,
        category: savedData.category,
        createdAt: savedData.createdAt,
        updatedAt: savedData.updatedAt
    }
};


export const getAllInventory = async (): Promise<INVENTORY[]> => {

    // wait until document fetches the data from firebase
    const document = await inventoryRepository.getDocuments("inventory");

    // use map to allocate document data and transform into Event data form
    // and return an array of Events as it Promise<Event[]>
    return document.docs.map(doc => {
        const data = doc.data() as Omit <INVENTORY, "id">;
        return{
            id:doc.id,
            ...data
        } as INVENTORY;
    });
};


export const getInventoryById = async (id: string): Promise<INVENTORY | undefined> => {
    
    // wait until documnet fetches the data from firebase
    const document = await inventoryRepository.getDocumentById("inventory", id);

    // if document is invalid
    if(!document){
        throw new Error("Id is invalid");
    }
    
    // since document.data() does not have id field, remove id from the data
    // and will have it back when it returns Promise<Event> type 
    const data = document.data() as Omit<INVENTORY, "id">;

    return {
        id: document.id,
        ...data
    }
};

export const updateInventory = async (id: string, updateData: Omit<INVENTORY, "id" | "createdAt"> ): Promise<INVENTORY> => {
    
    // fetch Inventory by its id
    const existingDocument = await getInventoryById(id);

    // if the inventory is invalid
    if(!existingDocument){
        throw new Error("Id is invalid");
    }

    // update the data of the id, and updatedAt will be now
    await inventoryRepository.updateDocument("inventory", id, {...updateData, updatedAt: new Date()});

    // object spread operator to merge updated code into existing one
    return {
        ...existingDocument,
        ...updateData,
        updatedAt: new Date()
    }
};

export const deleteInventory = async (id: string): Promise<void> => {

    // fetch Inventory by its id
    const document = await getInventoryById(id);

    // if the inventory is invalid
    if(!document){
        throw new Error("Id is invalid");
    }

    // delete the particular inventory by its id in the database
    await inventoryRepository.deleteDocument("inventory", id);

}