// console.log("Anish is hacker")
// console.log("sujeet is hecker")


// setTimeout(()=>{
//     console.log("i am inside setTimeout")
// },3000)


// setTimeout(() => {
//     console.log("i  am inside setTimeout 2")
// },1000);

// console.log("the end")


const fn = () =>{
    console.log("nothing")
}

const callback = (arg,fn) => {
    console.log(arg)
    fn()
}


// callback("Anish is greate",fn)


const loadscript = (src , callback) =>{
    let sc = document.createElement("script")
    sc.src = src;
    sc.onload = callback("Annii", fn)
    document.head.append("sc")
} 

loadscript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js",callback)