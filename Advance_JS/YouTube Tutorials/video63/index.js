let arr = [1  , 2 , 3 , 4 , 7]


console.log(arr , typeof(arr));

console.log(arr.length); // print length of the array

arr[0] = 9;

console.log(arr[0]) 
console.log(arr[1]) 
console.log(arr[3])    
console.log(arr[4])    

console.log(arr.toString());  // array will be printed as comma seperated string

console.log(arr.join(" and "));  // two element of the array will be seperated by and

arr.pop();  // remove last element

console.log(arr);

arr.push(6); // add new element

console.log(arr);

arr.push("ashutosh");  // add new element at the end
 
console.log(arr);

arr.shift() // removes first element

console.log(arr);


arr.unshift("Sh"); // add new element at the starting of the array

console.log(arr);


delete arr[4]; // delete an element from the array but space is still reserved

console.log(arr);

console.log(arr.length);

console.log(arr[4]);


let x = [3,4,5];
let y = [6,7,8];
let z = [1,2, 0];

w = x.concat(y , z);  // concatenate y and z with x then store in w  .  It will not change x , y , z . They will remain same

console.log(x);
console.log(w);
console.log(typeof(w));
console.log(w.length)


w.sort();  // this method will sort the array

console.log(w);

w.splice(1 , 3); // This will remove elements from index 1 to 3 from array

console.log(w)


arr = [1 ,2 ,3 ,4 , 5];


let multipliedArray = arr.map( function(element)
{
    return element * 2;
})

console.log(multipliedArray);



let evenArray = arr.filter(function(element){
    return element % 2 == 0;
})

console.log(evenArray);


let sum = arr.reduce(function(acc , cur){
    return acc + cur;
})

console.log(sum);