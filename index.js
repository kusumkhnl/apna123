import express from "express"
import dotenv from "dotenv"
import { CreateProduct, DeleteProduct, GetAllProduct, GetProductById, UpdateProduct } from "./controller/product_handler.js"
dotenv.config()

let app =express()
app.use(express.json())
let PORT=process.env.PORT ||8080

app.get(
    "/",
      (req, res)=>{
        console.log("My first api initial route called")
        res.send("Welcome to my node js api")
    }
)
 

app.get("/product",GetAllProduct)
app.get("/product/:id",GetProductById)
app.post("/product",CreateProduct)
app.put("/product/:id",UpdateProduct)
app.delete("/product/:id",DeleteProduct)

app.listen(
    PORT,
    ()=>{
        console.log("Server has started listening on port " + PORT)
    }
)