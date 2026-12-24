function reverse(str) {
    return str.split("").reverse().join("");
}

console.log(reverse("hello"));


function palindrome(str) {
    let rev = str.split("").reverse().join("");

    if (str === rev) {
        return "Palindrome";
    } else {
        return "Not Palindrome";
    }
}

console.log(palindrome("madam"));


function vowels(str) {
    let count = 0;

    for (let ch of str.toLowerCase()) {
        if ("aeiou".includes(ch)) {
            count++;
        }
    }

    return count;
}

console.log(vowels("JavaScript"));


function consonants(str) {
    let count = 0;

    for (let ch of str.toLowerCase()) {
        if (ch >= 'a' && ch <= 'z' && !"aeiou".includes(ch)) {
            count++;
        }
    }

    return count;
}

console.log(consonants("hello"));


function frequency(str, ch) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === ch) {
            count++;
        }
    }

    return count;
}

console.log(frequency("banana", "a"));