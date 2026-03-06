// const http =require('http')

//const port =5000
//const app = http.createserver((req,res)=>{
//    res.end('khusi')
// })



const fs = require('fs')
fs.writeFileSync('fileOne.txt','this is first...')

//fs.unlinksyns('fileOne.txt')

const data =fs.readFileSync('fileOne.txt',"utf-8")    //utf-8(human readable ke liye)
console.log(data)

fs.writeFileSync('fileOne.txt',"this line secound..")
const data1 =fs.readFileSync('fileOne.txt','utf-8')
console.log(data1)