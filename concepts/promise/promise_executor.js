const inventory = {
  sunglasses: 1900,
  pants: 1088,
  bags: 1344
};

const e = function(resolve, reject){
  let condition = true
  if (condition){
    return resolve("condition is accepted");
  } else {
    return reject("error in handling condition");
  }
}
const af = async function(){
  const g = new Promise(e);
  const result = g;
  console.log(result)
  return result;
}
const r = await af();
console.log(r)