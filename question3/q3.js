let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));
let foundX = -1;

for (let x = 0; x <= 10000; x++) {
    let sum = N + x;
    

    let str = sum.toString();
    let revStr = "";
    for (let i = str.length - 1; i >= 0; i--) {
        revStr += str[i];
    }

    if (str === revStr && sum % K === 0) {
        foundX = x;
        break;
    }
}
alert(foundX);