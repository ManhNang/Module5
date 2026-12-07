function fibonacci(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error("Vị trí n phải là số nguyên không âm.");
    }
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}
function main() {
    const count = 10;
    let sum = 0;
    const sequence = [];
    console.log(`Dãy số Fibonacci gồm ${count} phần tử đầu tiên:`);
    for (let i = 0; i < count; i++) {
        const value = fibonacci(i);
        sequence.push(value);
        sum += value;
        console.log(`Phần tử thứ ${i + 1} (F(${i})): ${value}`);
    }
    console.log(`Dãy Fibonacci: ${sequence.join(", ")}`);
    console.log(`Tổng của ${count} số Fibonacci đầu tiên là: ${sum}`);
}
main();
//# sourceMappingURL=main.js.map