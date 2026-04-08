// let obj = {
//     a : 1,
//     b : "ashutosh"
// }

// console.log(obj)


// let animal = {
//     eats : true
// };

// let rabbit = {
//     jumps : true
// };

// rabbit.__proto__ = animal; // sets rabbit.[[prototype]] = animal 


class Animal{
    constructor(name){
        this.name = name
        console.log("Class is created");
    }


    eats(){
        console.log("Kha raha hoon");
    }

    jumps(){
        console.log("Kood raha hoon");
    }
}

let a = new Animal("Bunny");

console.log(a)

class Lion extends Animal {
    constructor(name){
        super(name)
        // this.name = name
        console.log("He is a lion");
    }

}

let l = new Lion("Shera");

console.log(l)