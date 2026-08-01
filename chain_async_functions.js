let af1 = async function () {
  console.log("async function 1 initiated")
  await af3().then(()=>{
    return af3()
  })
}

let af2 = async function () {
  console.log("async function 2 initiated")
  await af3()
}

let af3 = async function () {
  console.log("async function 3 initiated")
  return new Promise((res) => {
    setTimeout(() => {
      res("async function 3 inner method resolved")
    }, 2000)
  })
}

console.log("async functions created")
let r = await af1()
console.log(r)
