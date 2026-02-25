export interface INVENTORY {
    id: string;
    name: string;
    sku: string;
    quantity: number;
    price: number;
    category: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface POST{
    name: string;
    sku: string;
    quantity: number;
    price: number;
    category: string;
}