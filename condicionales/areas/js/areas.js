function compareAreas(sizeOne, sizeTwo, sizeThree) {
  const areaOne = sizeOne * sizeOne;
  const areaTwo = sizeTwo * sizeTwo;
  const areaThree = sizeThree * sizeThree;

  let description;

  if (areaOne === areaTwo && areaOne === areaThree) {
    description = "areas equals";
  } 
  else if (areaOne === areaTwo && areaOne > areaThree) {
    description = "areaOne and areaTwo greater";
  } 
  else if (areaOne === areaThree && areaOne > areaTwo) {
    description = "areaOne and areaThree greater";
  } 
  else if (areaTwo === areaThree && areaTwo > areaOne) {
    description = "areaTwo and areaThree greater";
  } 
  else if (areaOne > areaTwo && areaOne > areaThree) {
    description = "areaOne is greater";
  } 
  else if (areaTwo > areaOne && areaTwo > areaThree) {
    description = "areaTwo is greater";
  } 
  else {
    description = "areaThree is greater";
  }

  return {
    description: description,
    areaOne: areaOne,
    areaTwo: areaTwo,
    areaThree: areaThree
  };
}

const sizeOne = parseFloat(prompt("Ingrese el lado del primer cuadrado:"));
const sizeTwo = parseFloat(prompt("Ingrese el lado del segundo cuadrado:"));
const sizeThree = parseFloat(prompt("Ingrese el lado del tercer cuadrado:"));

const results = compareAreas(sizeOne, sizeTwo, sizeThree);

console.log(results.description);
console.log("areaOne:", results.areaOne);
console.log("areaTwo:", results.areaTwo);
console.log("areaThree:", results.areaThree);