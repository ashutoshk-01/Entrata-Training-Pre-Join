// async function getData(){
//   return new Promise((resolve , reject)=>{
//         setTimeout(()=>{
//             resolve(300)
//         } , 3500)
//   })
// }

async function getData(){
  let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
      let data = await x.json()
      return data

      
}


async function main(){

    console.log("Loading modules")
    
    console.log("Do something else")
    
    console.log("Load data")
    
    let data = await getData()

    console.log(data)
    
    console.log("Process data")
}

main()


// data.then((a)=>{
//     console.log(data)

//     console.log("Process data")
// })
