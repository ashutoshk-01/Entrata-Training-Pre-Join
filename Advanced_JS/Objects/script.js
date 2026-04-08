// Create an Object
const person1 = {firstName:"John", lastName:"Doe", age:50, eyeColor:"blue"};
console.log(person1);


// Create an Object
const person2 = {
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
};

console.log(person2);


// Create an Object
const person3 = {};

// Add Properties
person3.firstName = "John";
person3.lastName = "Doe";
person3.age = 50;
person3.eyeColor = "blue";
console.log(person3);


//using new keyword

// Create an Object
const person4 = new Object({
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
});

console.log(person4);
//object methods

const person5 = {
  firstName: "John",
  lastName : "Doe",
  age      : 50,
  fullName : function() {
    return this.firstName + " " + this.lastName;
  }
};

