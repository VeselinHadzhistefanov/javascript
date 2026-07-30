// async function returning promise 
let f = async function () {
  let r = new Promise((resolve, reject) => {
    setTimeout(() => { resolve("promise was processed") }, 2000)
  })
  return r
}

// async function creating a promise to pass as a return value
let af = async function () {
  let result = f
  return result().then(()=>{
    console.log("first promise was processed")
    return "second promise was resolved"
  })
}

// console.log("first async funciton created")
// let a = await f()
// console.log(a)
console.log("second async function created")
let b = await af()
console.log(b)
