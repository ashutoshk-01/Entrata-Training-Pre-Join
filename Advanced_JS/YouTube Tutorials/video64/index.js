//  arr = [1 ,2 , 3, 4 ,];

 
//  factorial = arr.reduce(function(acc , cur){
//     return acc * cur;
//  })
//  console.log(factorial);



function factorial(number){  // Using reduce function
   let arr = Array.from(Array(number + 1).keys());

   c = arr.slice(1 , ).reduce((a, b)=> a * b)  

   return c;
}


function facFor(number)  // using For Loop
{
   let fac = 1;
   for (let index = 1; index <= number; index++) { 
      fac = fac * index;
   }
   return fac;
}

console.log(factorial(6));
console.log(facFor(6));