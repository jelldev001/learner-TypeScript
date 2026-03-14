import * as ProductService from "../services/productService";  // * as คือเอามาทังหมุด function ใน productionService
import { Request, Response } from "express";

// อ่่านและแสดงข้อมูลสิ้นค้าทังหมด

export const getAllproduct = async (req: Request, res: Response) => {
    try {
        const products = await ProductService.getAllProducts()
        // ProductService.getAllProducts คือการเข้าถื้ง function getAllproducts import from service 

        res.json(products)
    } catch (err) {
        const error = err as Error
        res.status(500).json({ message: error.message })
    }
}
export const getProductById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id)
        const product = await ProductService.getProductById(id)
        if (product === null) {
            res.status(404).json({
                message: 'Product not found'
            })
        } else {
            res.status(200).json(product)
        }

    } catch (err) {
        const error = err as Error
        res.status(500).json({ message: error.message })
    }
}
export const createProduct = async (req: Request, res: Response): Promise<void> => {
    const { name, price } = req.body
    try {
        const product = await ProductService.createProduct(name, price)
        res.status(201).json(product)
    } catch (err) {
        const error = err as Error
        res.status(500).json({ message: error.message })
    }

}
export const updateProduct = async (req: Request, res: Response): Promise<void> => {
    const id = parseInt(req.params.id)
    const { name, price } = req.body
    try {
        const product = await ProductService.updateProduct(id, name, price)
        res.status(200).json(product)
    } catch (err) {
        const error = err as Error
        res.status(500).json({ message: error.message })
    }
}
export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
    const id = parseInt(req.params.id)
    try {
        await ProductService.deletProduct(id)
        res.status(204).send()
    } catch (err) {
        const error = err as Error
        res.status(500).json({ message: error.message })

    }

}