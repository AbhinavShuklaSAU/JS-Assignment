let L = parseInt(prompt("Enter L:"));
let R = parseInt(prompt("Enter R:"));
let K = parseInt(prompt("Enter K:"));
let count = 0;

for (let i = L; i < R; i++) {
    if (i % K === 0) {
        let num = i;
        let sumOfDigits = 0;
        let hasZero = false;
        let temp = num;

        while (temp > 0) {
            let digit = temp % 10;
            if (digit === 0) {
                hasZero = true;
                break;
            }
            sumOfDigits += digit;
            temp = Math.floor(temp / 10);
        }

        if (!hasZero && sumOfDigits > 1) {
            let isPrime = true;
            for (let j = 2; j <= Math.sqrt(sumOfDigits); j++) {
                if (sumOfDigits % j === 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                count++;
            }
        }
    }
}
alert(count);