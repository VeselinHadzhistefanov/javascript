function getResult(id) {
  return new Promise((resolve, reject) => {
    resolve(id)
  })
}

const result = await getResult(15)
console.log(result)