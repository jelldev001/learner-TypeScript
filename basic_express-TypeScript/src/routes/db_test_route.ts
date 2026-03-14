import Express from "express";
import { Request, Response } from "express";
const Router = Express.Router()
import pool from "../utils/db";

Router.get('/connectdb', async (req: Request, res: Response) => {
    try {
        const client = await pool.connect()
        const result = await client.query('SELECT NOW()')
        // console.log(result)
        client.release() // คืน connection ใ้ห Pool เพือ่ให้ connection นี้สามารถใข้งานได้อิก เพื่อปล่อย  connection ให้้ connection อื่นใข้งานได้
        res.status(200).json({
            message: "databas connection successfully"
        })
        console.log("databas connection successfully")

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "databas connection failed ",
            error: err
        })

    }
})

export default Router;