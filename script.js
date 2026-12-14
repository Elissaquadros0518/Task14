
function check(n){
console.log("number to be checked ",n);
// sum of first n numbers
let sum = 0;
for(let i = 1; i <= n; i++) {
    sum = sum + i;
}
console.log("sum of first", n, "numbers is : ", sum);

// table of n
for(let i = 1; i <= 10; i++) {
    let mul = i * n;
    console.log(n, "*", i, "=", mul);
}

// prime number
let i = 2;
let isPrime = true;

while(i < n) {
    if(n % i == 0) {
        isPrime = false;
        break;
    }
    i++;
}

if(isPrime && n > 1) {
    console.log(n, "is a Prime Number");
}
else {
    console.log(n, "is not a Prime Number");
}

// factors
console.log("factors of", n, "are : ");

for(let i = 1; i <= n; i++) {
    if(n % i == 0) {
        console.log(i);
    }
}

// Sum of all digits
let temp = n;
let add = 0;

while(temp > 0) {
    let num = temp % 10;
    add = add + num;
    temp = Math.floor(temp / 10); //Math.floor = rounds a number down to the nearest smallest integer, removing its decimal part
}

console.log("Sum of digits =", add);

// Armstrong Number
let temp2 = n;
let add2 = 0;

while(temp2 > 0) {
    let rem = temp2 % 10;
    add2 = add2 + (rem * rem * rem);
    temp2 = Math.floor(temp2 / 10);
}

if(add2 == n) {
    console.log(n, "is an Armstrong Number");
}
else {
    console.log(n, "is not an Armstrong Number");
}
}
check(153);
check(10);
check(17);
check(2);
check(6);

//imp- A function check(n) is a reusable block of code that accepts a number n as an argument and performs all the specified operations on it.