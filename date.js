// const x = 6
// const y = 7 
// const z = 10
// module.exports = {x, y, z}

 const getdate =()=>{
    const date = new Date()
    console.log(date)
 }

 const gettime = ()=>{
    const date = new Date()
    const time = date.toLocaleTimeString()
    console.log(time)
 }

 module.exports = {getdate,gettime}