import  Express  from "express";
import Router from "./routes/route";
import ProductRouter from "./routes/productRoute";
import connectdb from "./routes/db_test_route";
const port = 3333
const app = Express ()
//middleware
app.use(Express.json())


app.use(Router)
app.use(ProductRouter)
app.use(connectdb)




app.listen(port,()=>{
    console.log(`http://localhost:${port}`)
}) 

export default app;