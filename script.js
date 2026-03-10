//1
function if1(a) {
    if (a > 0) a += 1;
    return a;
}

//2
function if2(a) {
    if (a > 0) a += 1;
    else a -= 2;
    return a;
}

//3
function if3(a) {
    if (a > 0) a += 1;
    else if (a < 0) a -= 2;
    else a = 10;
    return a;
}

//4
function if4(a, b, c) {
    let count = 0;
    if (a > 0) count++;
    if (b > 0) count++;
    if (c > 0) count++;
    return count;
}

//5
function if5(a, b, c) {
    let positive = 0, negative = 0;
    [a, b, c].forEach(x => {
        if (x > 0) positive++;
        else if (x < 0) negative++;
    });
    return { positive, negative };
}

//6
function if6(a, b) {
    return a > b ? a : b;
}

//7
function if7(a, b) {
    if (a < b) return 1;
    else return 2;
}

//8
function if8(a, b) {
    if (a > b) return [a, b];
    else return [b, a];
}

//9
function if9(a, b) {
    let min = Math.min(a, b);
    let max = Math.max(a, b);
    return { A: min, B: max };
}

//12
function if12(a, b, c) {
    return Math.min(a, b, c);
}

//13
function if13(a, b, c) {
    let arr = [a, b, c].sort((x, y) => x - y);
    return arr[1]; // o‘rtadagi son
}
console.log(if1(5));
console.log(if3(0));        
console.log(if4(1, -2, 3)); 
console.log(if8(4, 9));     
console.log(if13(5, 1, 3));