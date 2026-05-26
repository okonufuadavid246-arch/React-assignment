// app.js
//simple E-commerce API using Node.js + Express
const express =require("express");
const app = express();
const PORT =3000;
app.use(express.json());
//Fake database
let product =[
    {
id: 1,
name: "Gaming Laptop",
price: 1200,
stock: 5,
    },
    {
     id:2,
     name: "Wireless Mouse",
     price: 25,
     stock: 20,   
    },
];
let cart = [];
app.get("/product", (req,res)=> {res.json(products);
});
app.get("/product/:id",(req,res)=>{
    const product=products.find((p)=>p.id ===
parselnt(req.params.id)
);
if (!product){
    return res.status(404).json({
        message: "product not found",
    });
}
res.json(product);
});
app.post("/products",(req,res)=>
{
    const {name,price,stock}= req.body;
    const newPRODUCT={
        id:products.length + 1,
        name,
        price,
        stock,
    };
    products.push(newProduct);
    res.status(201).json({
        message:"Product added",
        product:newProduct,
    });

});

app.post("/cart",(req,res)=>{
    const{productld,quantity}=req.body;
    const product = products.find((p)=>p.id===productld
);
if(product){
    return res.status(404).json({
        message: "Product not found",
    });
}
if(product.stock < quantity){
    return response.status(400).json({
        message: "Not enough stock",
    });
}
const cartltem ={
    productld,
    quantity,
};
cart.push(cartltem);
product.stock-= quantity;
res.json({
    messages:"Added to cart",
    cart,
});
});
app.get("/cart",(req,res)=>{
    res.json(cart);
});

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});