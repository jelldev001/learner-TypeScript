import Express from "express";
import { Request, Response } from "express";
const Router = Express.Router()
Router.get('/', (_: Request, res: Response) => {
    res.send("<h1>Server is running on port 3333<h1/>")
})

export default Router; 