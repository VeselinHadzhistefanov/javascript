// Non async
var data = null
async function doSomethingThen(callback) {
  // Do something:
  console.log("Do something function ran.")
  await callback((arg1) => { console.log(arg1) }, (arg1) => { console.log(arg1 + " data is rejected.") })
}
doSomethingThen(async (resolve, reject) => {
  await setTimeout(() => {
    if (data) {
      resolve(data)
    } else {
      reject(data)
    }

  }, 2000)
}
)
data = "Not null"
