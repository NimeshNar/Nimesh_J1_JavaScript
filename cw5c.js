const arr=[2,5,8,3,6,9]

const sum = arr.reduce((arr,tot)=>{
    return (tot += arr);
})

console.log(sum);
