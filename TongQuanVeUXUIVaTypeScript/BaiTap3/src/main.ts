/**
 * Tính giá trị Fibonacci tại vị trí n (0-indexed) bằng phương pháp đệ quy.
 * F(0) = 0, F(1) = 1, F(n) = F(n - 1) + F(n - 2) với n >= 2.
 */
function fibonacci(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Vị trí n phải là số nguyên không âm.");
  }
  if (n <= 1) {
    return n;
  }
  return fibonacci(n - 1) + fibonacci(n - 2);
}

/**
 * Sinh dãy Fibonacci gồm count phần tử đầu tiên, in từng số và tính tổng.
 */
function main(): void {
  const count: number = 10;
  let sum: number = 0;
  const sequence: number[] = [];

  console.log(`Dãy số Fibonacci gồm ${count} phần tử đầu tiên:`);

  for (let i: number = 0; i < count; i++) {
    const value: number = fibonacci(i);
    sequence.push(value);
    sum += value;
    console.log(`Phần tử thứ ${i + 1} (F(${i})): ${value}`);
  }

  console.log(`Dãy Fibonacci: ${sequence.join(", ")}`);
  console.log(`Tổng của ${count} số Fibonacci đầu tiên là: ${sum}`);
}

main();
