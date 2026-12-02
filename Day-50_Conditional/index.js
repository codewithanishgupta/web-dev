console.log("Hyy, Today i am discuss about What is conditional statements in js")

let age = 18;

let x = 5;
let y = 3;

console.log(x + y)
console.log(x - y)
console.log(x * y)
console.log(x ** y)
console.log(x / y)
console.log(x % y)


if (age >= 18) {
    console.log("You can drive!")
}
else {
    console.log("You can not drive!")
}

// if-else ladder

x = 45;
y = 55;
z= 32;

if (x>y && x>z){
   console.log("Maximum is ",x)
}else if(y>x && y>z){
    console.log("Maximum is ",y)
}else
    console.log("Maximum is ",z)