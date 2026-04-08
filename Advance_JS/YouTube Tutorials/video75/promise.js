console.log("This is promise")


 const prom1 = new Promise((resolve , reject)=>{
    let a = Math.random();

    if(a < 0.5)
    {
        reject("Promise failed")
    }
    else
    {
        setTimeout(()=>{
            console.log("Yes I am done");
            resolve("Ashu");

        } , 1000)
    }
 })

 const prom2 = new Promise((resolve , reject)=>{
    let a = Math.random();

    if(a < 0.5)
    {
        reject("Promise failed")
    }
    else
    {
        setTimeout(()=>{
            console.log("Yes I am done 2");
            resolve("Ashu 2");

        } , 1000)
    }
 })

 const prom3 = new Promise((resolve , reject)=>{
    let a = Math.random();

    if(a < 0.5)
    {
        reject("Promise failed")
    }
    else
    {
        setTimeout(()=>{
            console.log("Yes I am done 3");
            resolve("Ashu 3");

        } , 1000)
    }
 })

 let p = Promise.allSettled([prom1 , prom2  ,prom3])


 p.then((a)=>{
    console.log(a);
 }).catch((err)=>{
    console.log(err)
 })