console.log("Hellow solver.");

let a = 4;

function factorial(number){
    let arr = Array.from(Array(number+1).keys())
    // console.log(arr.slice(1,))
    let c = arr.slice(1,).reduce((a,b)=> a*b)
    return c
}


function facfor(number){
    fact = 1
    for (let i = 1; i <= number; i++) {
        fact = fact*i
    }
    return fact
}

console.log(factorial(a))
console.log(facfor(a));
