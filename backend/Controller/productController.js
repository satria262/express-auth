import Product from "../Models/product.js"

export const index = async (req, res) => {
    const data = await Product.find({})
    res.json({
        data
    })
} 

export const store = async (req, res) => {
    const input = await req.body
    console.log(input)
    const product = await Product.insertOne({
        name: input.name,
        description: input.description,
        price: input.price,
    }).then((result) => {
        console.log(result.data)
    }).catch((err) => {
        res.json(err)
    });
    res.json({
        product
    })
}

export const update = async (req, res) => {
    const input = await req.body
    const updatedProduct = await Product.findByIdAndUpdate(
        req.params.id,
        {
            name: input.name,
            description: input.description,
            price: input.price
        },
        {
            returnDocument: "after",
            runValidators: true
        }
    )
    res.json({
        updatedProduct
    })
}

export const destroy = async (req, res) => {
    const id = await req.params.id
    const deletedProduct = await Product.findByIdAndDelete(id)
    res.json({
        deletedProduct
    })
}