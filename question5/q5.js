let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));
let currentSum = 0;
let m = 0;
let skipValue = seed + 2;

while (currentSum < N) {
    m++;
    if (m % skipValue !== 0) {
        currentSum += m;
    }
}

alert("m: " + m + ", Sum: " + currentSum);