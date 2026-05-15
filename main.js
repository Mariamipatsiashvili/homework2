//1
let arr = [];
for (let i = 5; i <= 15; i++) {
  arr.push(i);
}
console.log(arr);
//2
let arr2 = [1, 2, 3, 4, 5];
console.log(arr2.reverse());
//3
let arr3 = [100, 2, 3, 9];
let min = arr3[0];
for (let i = 1; i < arr3.length; i++) {
  if (arr3[i] < min) min = arr3[i];
}
console.log(min);
//4
let arr4 = [1, 2, 3, 4, 5, 6, 7];
let start = 2;
let count = 3;
let result4 = arr4.slice(0, start).concat(arr4.slice(start + count));
console.log(result4);
//5
let arr5a = [1, 2];
let arr5b = [3, 4];
let merged = arr5a.concat(arr5b);
console.log(merged);
//6
let arr6 = [1, 2, 3, 4, 5, 6, 6, 7, 7];
let unique = [];
for (let i = 0; i < arr6.length; i++) {
  if (!unique.includes(arr6[i])) {
    unique.push(arr6[i]);
  }
}
console.log(unique);
//7
let arr7 = [1, 2, 3, 4, 5, 6, 7];
let even = [];
let odd = [];
for (let i = 0; i < arr7.length; i++) {
  if (arr7[i] % 2 === 0) even.push(arr7[i]);
  else odd.push(arr7[i]);
}
console.log(odd);
console.log(even);
//8
let arr8 = [1, 2, 3, 4, 5, 6, 7, -1, -2, -3, -4];
let positiveCount = 0;
let negativeSum = 0;
for (let i = 0; i < arr8.length; i++) {
  if (arr8[i] > 0) positiveCount++;
  else if (arr8[i] < 0) negativeSum += arr8[i];
}
console.log(positiveCount);
console.log(negativeSum);
//9
let arr9 = [1, -2];
let inverted = [];
for (let i = 0; i < arr9.length; i++) {
  inverted.push(-arr9[i]);
}
console.log(inverted);
//10
let arr10 = [1, [2, [3]], [4]];
function flatten(arr) {
  let flat = [];
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      flat = flat.concat(flatten(arr[i]));
    } else {
      flat.push(arr[i]);
    }
  }
  return flat;
}
console.log(flatten(arr10));
//11
let fruits = ["apple", "banana", "orange", "kiwi"];
let bananaIndex = fruits.indexOf("banana");
if (bananaIndex !== -1) {
  fruits.splice(bananaIndex, 1);
}
let orangeIndex = fruits.indexOf("orange");
if (orangeIndex !== -1) {
  fruits.splice(orangeIndex, 0, "mango");
}
console.log(fruits);
