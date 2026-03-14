import Express from "express";
import * as productController from "../controllers/productController";  // * as คือเอามาทังหมุด function ใน producControllers

const Router = Express.Router()

Router.get('/products', productController.getAllproduct)
Router.get('/product/:id', productController.getProductById)
Router.post('/createproduct', productController.createProduct)
Router.put('/updateproduct/:id', productController.updateProduct)
Router.delete('/deleteproduct/:id', productController.deleteProduct)



export default Router;