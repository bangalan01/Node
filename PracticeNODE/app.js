const http = require('http')
const path =requier("path")
const colors =require('colors')
require('dotevn').config()



const port =process.env.PORT ||5000
const app =http.createServer((req,res)=>{
    res.end("hello")
})

console.log(__dirname)
path.join(__dirname,'/upload')

app.listen(port,()=>{
    console.log(`Hamara server start huya http://localhost:${port}`.rainbow)
})