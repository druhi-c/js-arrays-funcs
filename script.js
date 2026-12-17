// Dummy array for testing
const numbers = [4, 8, 2, 11, 6, 7, 10];

// 1. Normal function: find the maximum number
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

// 2. Anonymous function: sum of all elements
const findSum = function (arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum;
};

// 3. Arrow function: count the odd numbers
const countOdd = (arr) => {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      count++;
    }
  }
  return count;
};

const arrayText = "Array: " + numbers.join(", ");
const maxText = "Maximum number: " + findMax(numbers);
const sumText = "Sum of all elements: " + findSum(numbers);
const oddText = "Count of odd numbers: " + countOdd(numbers);

console.log(arrayText);
console.log(maxText);
console.log(sumText);
console.log(oddText);

document.getElementById("array").textContent = arrayText;
document.getElementById("max").textContent = maxText;
document.getElementById("sum").textContent = sumText;
document.getElementById("odd").textContent = oddText;