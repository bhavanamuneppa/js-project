function largest(arr) {
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(largest([10, 45, 23, 89, 12]));
// Output: 89

function smallest(arr) {
    let min = arr[0];

    for (let num of arr) {
        if (num < min) {
            min = num;
        }
    }
    return min;
}
console.log(smallest([10, 45, 23, 89, 12]));
// Output: 10


function sum(arr) {
    let total = 0;

    for (let num of arr) {
        total += num;
    }
    return total;
}
console.log(sum([10, 20, 30, 40]));
// Output: 100


function average(arr) {
    let total = 0;

    for (let num of arr) {
        total += num;
    }
    return total / arr.length;
}
console.log(average([10, 20, 30, 40]));
// Output: 25


function secondLargest(arr) {
    let first = -Infinity;
    let second = -Infinity;

    for (let num of arr) {
        if (num > first) {
            second = first;
            first = num;
        } else if (num > second && num !== first) {
            second = num;
        }
    }

    return second === -Infinity ? "No second largest" : second;
}

console.log(secondLargest([10, 50, 30, 80, 60]));
// Output: 60