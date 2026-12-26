console.log("This is promise! ")

let prom1 = new Promise((resolve,reject) => {
    let a = Math.random()

    if (a < 0.5){
        reject("No randome number was not supporting.")
    }else{
        setTimeout(() => {
            console.log("Yes i am done!")
            resolve("Anish Gupta")
        }, 3000);
    }
})

let prom2 = new Promise((resolve,reject) => {
    let a = Math.random()

    if (a < 0.5){
        reject("No randome number was not supporting. 2")
    }else{
        setTimeout(() => {
            console.log("Yes i am done! 2")
            resolve("Anish Gupta 2")
        }, 1000);
    }
})
let prom3 = new Promise((resolve,reject) => {
    let a = Math.random()

    if (a < 0.5){
        reject("No randome number was not supporting.")
    }else{
        setTimeout(() => {
            console.log("Yes i am done! 3")
            resolve("Anish Gupta 3")
        }, 4000);
    }
})


let p3 = Promise.race([prom1,prom2,prom3])

p3.then((a) => {
    console.log(a)
}).catch(err =>{
    console.log(err)
})