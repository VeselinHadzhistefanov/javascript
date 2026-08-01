const inventory = {
  sunglasses: 1900,
  pants: 1088,
  bags: 1344
};

// Write your code below:
const myExecutor = function (resolve, reject) {
  let condition = inventory.sunglasses > 0
  if (condition) {
    return resolve("Sunglasses order processed.");
  } else {
    return reject("That item is sold out.");
  }
}

const orderSunglasses = function () {
  const g = new Promise(myExecutor)
  return g
}