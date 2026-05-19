
import AllProduct from "../data/product_data.js"

let GetAllProduct = (req,res)=>{
    let resData = {
        message: "All Product fetched successfully",
        data: AllProduct
    }
    res.status(200).json(resData)
}

let GetProductById = (req,res)=>{
     let id = req.params.id
    console.log("req.id:", id)
    let filteredUser = AllProduct.find(
        (ele)=>{
            return ele.id == id
        }
    )
    let data = {
        message: `Product with id ${id} fetched successfully`,
        data: filteredUser
    }
    res.json(data)
}
let CreateProduct = (req,res)=>{
    let reqData = req.body
    console.log("Create Product:", reqData)
    let id = AllProduct.length+1
    reqData.id =id
    // save to array
    AllProduct.push(reqData)
    console.log("After insertion:", AllProduct)
    let data={
        message: "Product Created Successfully",
        data: AllProduct
    }
    res.json(data)
}
let UpdateProduct = (req,res)=>{
     let id = req.params.id
    let reqData = req.body
    let matchedProduct = AllProduct.find(
        (ele)=>ele.id == id
    )
    if(matchedProduct){
        let name = reqData.name
        let price = reqData.price
        if(name){
            matchedProduct.name = name
        }
        if(price){
            matchedProduct.price= price
        }
        let data={
            message: "Product Created Successfully",
            data: AllProduct
        }
        res.json(data)
    } else{
        res.json({
            message: `Cannot find Product with id ${id}`
        })
    }
}
let DeleteProduct = (req,res)=>{
    let id = req.params.id
    if(id < 0){
        res.status(400).json(
            {
                message: "ID is invalid"
            }
        )
        return
    }
     let indexRelatedToId = AllProduct.findIndex(
        (ele,i)=>{
            return ele.id == id
        }
    )

    if(indexRelatedToId == -1){
        res.status(404).json(
            {
                message: `Product with id ${id} not found`
            }
        )
        return
    }
     AllProduct.splice(indexRelatedToId,1)

    let data = {
        message: "Product deleted successfully",
        data: AllProduct
    }
    res.status(200).json(data)
}

export {GetAllProduct, GetProductById, CreateProduct, UpdateProduct, DeleteProduct}