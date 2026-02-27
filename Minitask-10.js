let arr1 = [1, 2];
let arr2 = [3, 4];
let arr3 = arr1.concat(arr2);  // arr3 is [1, 2, 3, 4]js

let str1 = "Hello";
let str2 = "World";
let result = str1.concat(" ", str2);

console.log(result); // Output: Hello World

console.log(arr1)
console.log(arr2)
console.log(arr3)
console.log(typeof "text")

let arr4 = [1, 2];
let arr5 = [3, 4];

function logicConcat(input1, input2) {
  if (Array.isArray(input1)&& Array.isArray(input2)){
      return [...input1, ...input2];
  }
  else if(typeof input1 === "string" ){
      return `${input1}${input2}`
  }
}
let arr6 = logicConcat(arr4, arr5)

console.log(arr4)
console.log(arr5)
console.log(arr6)

let str3 = logicConcat(str1, str2)
console.log(str3)
