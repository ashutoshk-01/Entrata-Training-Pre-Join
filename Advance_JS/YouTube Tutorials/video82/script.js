async function sleep(){
    return new Promise((resolve , reject)=>{
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

//IIF - Imediate invoke function

// (async function main(){

//     let a = await sleep()
//     console.log(a)
//     let b = await sleep()
//     console.log(b)
// })()

    // let [x, y , ...rest] = [1,5 , 7 , 8 , 9  , 10]  //Destructing
    // console.log(x , y , rest)

    let obj = {
        a : 1, 
        b : 2
    };

    const {a, b}  = obj
    
    console.log(a , b)



    function sum(a, b, c){
        return a + b + c
        
    }

    let arr = [1, 2, 3]

    console.log(sum(arr[0],  arr[1] , arr[2]))
    console.log(sum(...arr)) //Spread operator

    let obj2 = {...arr}
    console.log(obj2)
