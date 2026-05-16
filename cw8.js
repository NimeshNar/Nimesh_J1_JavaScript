const order = [
    {
        name : "Electronic",
        price : 20000,
    },
    {
        name : "Clothing",
        price : 2000,
    },
    {
        name : "Electronic",
        price : 200,
    },
]
const totalValue=order.reduce((tot,order)=>{
    return tot = order.price + tot
},0)

console.log(totalValue);
