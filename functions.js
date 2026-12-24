function factorial(n) {
    let fact = 1;

    for (let i = 1; i <= n; i++) {
        fact = fact * i;
    }

    return fact;
}

console.log(factorial(5));

function reverse(n) {
    let rev = 0;

    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }

    return rev;
}

console.log(reverse(12345));

function palindrome(n) {
    let original = n;
    let rev = 0;

    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }

    if (original === rev) {
        return "Palindrome";
    } else {
        return "Not Palindrome";
    }
}

console.log(palindrome(121));


function prime(n) {
    if (n <= 1) {
        return "Not Prime";
    }

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return "Not Prime";
        }
    }

    return "Prime";
}

console.log(prime(7));


function fibonacci(n) {
    let a = 0;
    let b = 1;

    for (let i = 1; i <= n; i++) {
        console.log(a);

        let c = a + b;
        a = b;
        b = c;
    }
}

fibonacci(7);