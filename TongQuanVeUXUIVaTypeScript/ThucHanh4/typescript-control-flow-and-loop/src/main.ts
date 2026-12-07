let sum: number = 0;
let count: number = 0;

// Vòng lặp kiểm tra từng số nguyên i từ 2 trở đi
for (let i = 2; count < 30; i++) {
    let isPrime: boolean = true;
    
    // Trường hợp đặc biệt: 2 là số nguyên tố đầu tiên
    if (i === 2) {
        sum += i;
        count++;
        continue;
    }
    
    // Kiểm tra số nguyên tố từ 2 đến căn bậc 2 của i
    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) {
            isPrime = false;
            break;
        }
    }
    
    // Nếu không phải số nguyên tố thì bỏ qua
    if (!isPrime) {
        continue;
    }
    
    // Nếu là số nguyên tố: cộng vào tổng và tăng biến đếm
    sum += i;
    count++;
}

console.log(`Tổng của 30 số nguyên tố đầu tiên là: ${sum}`);