// 1. Addition
function add(a, b) {
    return a + b;
}
console.log(add(10, 20)); // 30

// 2. Even or Odd
function check(n) {
    return n % 2 === 0 ? "Even" : "Odd";
}
console.log(check(7)); // Odd

// 3. Largest of two numbers
function largest(a, b) {
    return a > b ? a : b;
}
console.log(largest(20, 10)); // 20

// 4. Divisible by both 3 and 5
function check(n) {
    return n % 3 === 0 && n % 5 === 0;
}
console.log(check(15)); // true

// 1. Reverse a string
function reverse(str) {
    return str.split("").reverse().join("");
}

console.log(reverse("hello")); // olleh

// 2. Palindrome string
function palindrome(str) {
    let rev = str.split("").reverse().join("");

    return str === rev;
}

console.log(palindrome("madam")); // true

// 3. Count vowels
function countVowels(str) {
    let count = 0;

    for (let ch of str.toLowerCase()) {
        if ("aeiou".includes(ch)) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("JavaScript")); // 3

// 2. Sum using reduce()
function sum(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

console.log(sum([10, 20, 30])); // 60

// 5. Remove duplicates
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 3, 4]));
// [1, 2, 3, 4]

// 1. Largest number
function largest(arr) {
    return Math.max(...arr);
}

console.log(largest([10, 50, 20, 80, 30])); // 80

// 2. Sum using reduce()
function sum(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

console.log(sum([10, 20, 30])); // 60
//add bhavana