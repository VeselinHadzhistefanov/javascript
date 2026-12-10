function getResults(identifier) {
  return new Promise((resolve, reject) => {
    const result = { identifier: identifier, data: "This field contains data." }
    resolve(result)
  })
}
const result = getResults(45)
console.log(result)