// Non async
var data = null
function doSomethingThen(callback){
  // Do something:
  console.log("Do something function ran.")
  callback()
}
doSomethingThen(()=>{console.log(data)})
data = "Not null"

// Async
