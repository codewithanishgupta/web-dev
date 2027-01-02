// let obj = {
//     a : 1 ,
//     b : "Anish Gupta"
// };

// console.log(obj)

// let animals = {
//     eat : true
// };

// let rabbit = {
//     jumps : true
// }

// rabbit.__proto__ = animals;

// console.log(rabbit)


class Animal {
    constructor(name){
        this.name = name
        console.log("Object is created.....")
    }

    eats(){
        console.log("Animal kha raha hai")
    }

    jumps(){
        console.log("Animal kood raha hai")
    }
}

class Lion extends Animal {
    constructor (name){
        super(name)
        console.log("Lion object created...")
    }

    eats(){
        super.eats()
        console.log("Kha raha hoon roar")
    }
}

let a = new Animal("Bunny");
console.log(a)

let l = new Lion("Shera")
console.log(l)