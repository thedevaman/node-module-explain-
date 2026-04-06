// const x = 6
// const y = 7 
// const z = 10
// module.exports = {x, y, z}

//  const getdate =()=>{
//     const date = new Date()
//     console.log(date)
//  }

//  const gettime = ()=>{
//     const date = new Date()
//     const time = date.toLocaleTimeString()
 //       return time
//     console.log(time)      //module me data get nhi krte kewal return kre console nhi
//  }

//  module.exports = {getdate,gettime}


const date = new Date();
const today_date = date.toDateString()
const time_now = date.toLocaleTimeString();
module.exports = {today_date,time_now}