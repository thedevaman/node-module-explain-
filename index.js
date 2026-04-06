// syncronious = "line by line execution"
// console.log("one")
// console.log("two")
// console.log("three")
// console.log("four")
// console.log("five")

// asyncronious
// console.log("one")
// setTimeout(()=>{  // this function asyncrnious
// console.log("two")
// },5000)
// console.log("three")
// console.log("four")
// console.log("five")

//promise
const getresult = ()=>{
    return new Promise((resolve,reject)=>{
     const isEmailsent = false
    setTimeout(()=>{
     if(isEmailsent)
     {
         
        resolve("email sent")
        
       
     }else{
         reject("email sent failed")
     }
     },5000)

    })
}


const result = getresult()
result

.then((res)=>{
    console.log(res)
})

.catch((err)=>{
   console.log(err)
})