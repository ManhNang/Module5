let money = 10000;

// Khai báo hàm buyACar trả về một Promise
const buyACar = (car: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (money >= 10000) {
                resolve("Can buy " + car);
            } else {
                reject("Do not have enough money");
            }
        }, 100);
    });
};

// Gán lại số tiền và gọi hàm buyACar
money = 1000001;

const promise = buyACar("Vinfast").then(
    (value) => {
        console.log(value);
    },
    (error) => {
        console.log(error);
    }
);