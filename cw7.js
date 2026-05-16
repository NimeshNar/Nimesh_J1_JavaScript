const Emp = [
    {
        name : "Nimesh",
        salary : 20000,
    },
    {
        name : "Atharva",
        salary : 2000,
    },
    {
        name : "Deepak",
        salary : 200,
    },
]

const filterEmp = Emp.filter((emp)=>{
    return emp.salary>200
})
console.log(filterEmp);