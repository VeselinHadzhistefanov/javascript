async function reportState(callback_resolve, callback_reject) {
  let result = ''
  result = 'Report state initiated.'
  console.log(result)
  setTimeout(() => {
    result = 'State check initiated.'
    console.log(result)
    callback_resolve(result)
  }, 2000)
  result = 'Report state reached function end.'
  console.log(result)
}
let result = await reportState(()=> {return 'Awaited'}, ()=>{return 'Rejected'})
console.log(result)
console.log('Synchronous behavior has returned.')
