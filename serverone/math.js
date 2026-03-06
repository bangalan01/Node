function addition(a,b){
    return a+b
}
function substraction(a,b){
    return a-b
}
function multipilcation(a,b){
    return a*b
}
function division(a,b){
    if(b==0){
    return "can't deivided by ZERO"}
    return a/b
}

module.exports={
    addition ,substraction, multipilcation,division
}