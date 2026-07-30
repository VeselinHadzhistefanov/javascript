// patterns 1: promise returned from a function
let handleRequest = function () {
  let result = new Promise((resolve, reject) => {
    if (true) {
      return resolve("The request was accepted.");
    } else {
      return reject("The request was rejected.");
    }
  })
  return result;
}

// pattern 2: async / await modern pattern
let handleRequestAsync = async function () {
  return setTimeout(() => { return "The request was processed" }, 2000)
}

console.log("Request handling initiated")
let requestResult = await handleRequestAsync();
console.log("Requests are handled async.")
console.log(requestResul)



