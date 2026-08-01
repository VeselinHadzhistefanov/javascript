const e = function (resolve, reject) {
  let condition = 0
  setTimeout(() => {
    condition = (Math.random()) * 2.0
    console.log(condition)
    if (condition > 1) {
      resolve("condition")
    } else {
      reject("failed to optain capacity")
    }
  }, 2000)
}

const f = async function () {
  try {
    console.log("promise with executor function created")
    const result = await function () {
      let g = new Promise(e)
      g.then(
        () => { console.log("then acceptance function ran") },
        (te) => { console.log("function threw an error") }
      )
      return g()
    }();
    console.log(result)
  } catch (et) {
    console.log("function threw an error in try block")
  }
}
f()


