function add(num1:number,num2:number):number{
    return num1+num2;
}

function subtract(num1:number,num2:number):number{
    return num1-num2;
}

function multiply(num1:number,num2:number,num3?:number):number{
    if(num3 !== undefined){
        return num1*num2*num3;
    } 
    return num1*num2;
}

function divide(num1:number,num2:number):number{
    if(num2===0){
        throw new Error("Cannot divide by zero"); 
    }
    return num1/num2;
}

console.log(`Addition: ${add(10,5)}`);
console.log(`Subtraction: ${subtract(10,5)}`);
console.log(`Multiplication: ${multiply(10,5)}`);
console.log(`Multiplication with 3rd number: ${multiply(10,5,2)}`);
console.log(`Division: ${divide(10,5)}`);