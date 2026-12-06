let g = function* () {
  for (let i = 0; i < 10; i++) {
    yield i;
  }
}

// variant 1: g populates an array 

for (i = 0; i < 11; i++) {
  try {
    console.log(g().next())
  } catch (e) {
    console.log(e)
  }
}

// variant 2: g is used in a for/of loop
//for() 
