// 1-masala

// function countVowels(str) {
//   let letters = "aeiouAEIOU";
//   let count = 0;
//   for (let i = 0; i < str.length; i++) {
//     if (letters.includes(str[i])) {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(countVowels("Hello World")); 


// ______________________________________________________

// 2-masala

// function longestCommonPrefix(strs) {
//   if (!strs.length) return "";
//   let prefix = strs[0];
//   for (let i = 1; i < strs.length; i++) {
//     while (strs[i].indexOf(prefix) !== 0) {
//       prefix = prefix.slice(0, prefix.length - 1);
//     }
//   }
//   return prefix;
// }

// console.log(longestCommonPrefix(["flower", "flow", "flight"]));
// ______________________________________________________________________

// 3-masala

// function minPairSum(arr) {
//   let min = Math.min(...arr);
//   let max = Math.max(...arr);
//   return [min, max];
// }

// console.log(minPairSum([1, 60, -10, 70, -80, 85])); 

// ________________________________________________________________________

// 4-masala
// function sumDigitsInString(str) {
//   let sum = 0;
//   for (let i = 0; i < str.length; i++) {
//     if (!isNaN(str[i]) && str[i] !== " ") {
//       sum += Number(str[i]);
//     }
//   }
//   return sum;
// }

// console.log(sumDigitsInString("a1b2c3")); 

// _________________________________________________________________

// 5-masala

// function allPalindromeSubstrings(str) {
//   let res = [];
//   for (let i = 0; i < str.length; i++) {
//     for (let j = i + 1; j <= str.length; j++) {
//       let sub = str.slice(i, j);
//       if (sub === sub.split("").reverse().join("")) {
//         res.push(sub);
//       }
//     }
//   }
//   return res;
// }

// console.log(allPalindromeSubstrings("ababa"));

// ____________________________________________________________

// 6-masala

// function findPairs(arr, k) {
//   let res = [];
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === k) {
//         res.push([arr[i], arr[j]]);
//       }
//     }
//   }
//   return res;
// }

// console.log(findPairs([1, 2, 3, 4, 5], 5)); 

//________________________________________________________________

// 7-masala

// function findPalindromes(a, b) {
//   let res = [];
//   for (let i = a; i <= b; i++) {
//     let str = i.toString();
//     if (str === str.split("").reverse().join("")) {
//       res.push(i);
//     }
//   }
//   return res;
// }

// console.log(findPalindromes(100, 150)); 

// _______________________________________________________________

// 8-masala

// function closestFibonacci(n) {
//   let a = 0, b = 1;
//   while (b < n) {
//     let temp = b;
//     b = a + b;
//     a = temp;
//   }
//   return [a, b];
// }

// console.log(closestFibonacci(10)); 

// ______________________________________________________________

// 9-masala

// function minMaxDifference(arr) {
//   let min = Math.min(...arr);
//   let max = Math.max(...arr);
//   return max - min;
// }

// console.log(minMaxDifference([3, 1, 4, 1, 5, 9])); 

// _______________________________________________________________

// 10-masalaa

function spiralOrder(m) {
  let res = [];
  while (m.length) {
    res.push(...m.shift());
    m.map(r => res.push(r.pop()));
    m.length && res.push(...m.pop().reverse());
    m.map(r => res.push(r.shift())).reverse();
  }
  return res;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log(spiralOrder(matrix)); 






