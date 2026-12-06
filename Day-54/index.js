console.log("Today, I discuss about String.")

let a = "Anish"

console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a[3])
console.log(a[4])
// console.log(a[5])  Undifined.

console.log(a.length)

let first_name = "Anish"
let last_name = "Gupta"

console.log("His name is "+first_name+" and his sir name is "+last_name)
console.log(`His name is ${first_name} and his sir name is ${last_name}`)


let b = "Simran"
console.log(b.toLocaleLowerCase())
console.log(b.toUpperCase())
console.log(b.length)

console.log(b.slice(2,4))
console.log(b.slice(1))

console.log(b.replace("ran","uu"))
console.log(b.concat(a))
console.log(b.concat("Jha ",a,last_name))


