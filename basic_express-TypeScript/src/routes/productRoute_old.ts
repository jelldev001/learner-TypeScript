import Express from "express";
import { Request, Response } from "express"
const Router = Express.Router()

interface Product {
    id: number;
    name: string;
    price: number;
}

const products: Product[] = []

Router.get('/products', (req:Request, res:Response) => {
    res.json(products)
})

Router.get('/products/:id', (req :Request, res:Response) => {
    // รับค่า Id from params
    const id = parseInt(req.params.id) // /:id จะเป็นstring สมือ
    // ค้นหาข็อมูลจาก array products ตาม id ที่รับมา
    const product = products.find(product => product.id === id)
    //
    if (!product) {
        res.status(404).json({ message: 'Product not found' })
        return
    }
    res.json(product)
})

Router.post('/products', (req: Request, res: Response) => {
    // ถ้าไม่่ได้ป้อนค่าอะไรจาก body เลย
    if (!req.body) {
        res.status(400).json({ message: "Missing required body" })
    }
    const { name, price, id } = req.body
    // console.log(req.body)
    // console.log(typeof(id))

    // ถ้าไม่มีข้อมูล
    if (!id || !name || !price) {
        res.status(400).json({ message: "Missing required fields : id, name, price" })
        return
    }
    else if (typeof id !== "number") {
        res.status(400).json({ message: "id must be a number" })
        return
    }
    else if (typeof name !== "string") {
        res.status(400).json({ message: "name must be a string" })
        return
    }
    else if (typeof price !== "number") {
        res.status(400).json({ message: "price must be a number" })
        return
    } else {
        products.push({ id, name, price })

        res.json({ message: "product added successfully" })
    }


})

Router.put('/product/:id', (req:Request, res:Response) => {
    // รับค่า Id from params
    const id = parseInt(req.params.id)

    if (!req.body) {
        res.status(400).json({ message: "Missing required body" })
        return
    }
    const { name, price } = req.body
    const product = products.find(product => product.id === id)

    if (!product) {
        res.status(404).json({ message: 'Product not found' })
        return
    }

    product.name = name
    product.price = price
    res.json({ message: 'Product updated successfully' })

})
Router.delete('/product/:id', (req:Request, res:Response) => {
    const id = parseInt(req.params.id)
    //// ค้นหาข้อมูลจาก Array products ตาม id ที่รับมา
    const index = products.findIndex(product => product.id === id) //findIndex() ใน JavaScript คือเมธอดสำหรับค้นหา ตำแหน่ง (index) ของสมาชิกตัวแรกใน Array ที่ผ่านเงื่อนไขในฟังก์ชันที่กำหนด
    //ຸถ้าไม่มีข้อมูลให้ส่ง status code 
    if (index === -1) {
        res.status(404).json({ message: 'Product not found' })
        return
    }
    products.splice(index, 1) //ลบข้อมูบตั้งแต่ index ที่ระบุ 1 ตัว
    // splice คือคือเมธอดสำหรับจัดการ Array ที่ใช้ เพิ่ม, ลบ, หรือแทนที่ สมาชิก (elements) โดยจะทำการแก้ไขที่ตัวแปร Array เดิมโดยตรง (Mutable) ไม่ใช่การสร้าง Array ใหม่ สามารถลบหรือเพิ่มข้อมูล ณ ตำแหน่งที่ระบุ (index) ได้อย่างอิสระ 

    res.json({ message: 'Product deleted successfully' })
})



export default Router;