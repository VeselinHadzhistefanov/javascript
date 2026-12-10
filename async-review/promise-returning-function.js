// The function returing a promise
function getResult(id) {

  function buildExec(res, rej) {
    const exec = (resolve, reject) => {
      const data = { name: "Identifier", id: id }
      // The resolve function getting called
      resolve(data)
    }
    return exec
  }

  function res(value) { return { ser: "555" } }
  const exec = buildExec(res, () => { return 0 })
  return new Promise(exec)
}

const data = getResult(5)
console.log(data)