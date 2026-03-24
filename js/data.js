//1
const user = {
  name: "Vladyslav",
  hobby: "IT",
  premium: true,
};

user.mood = "happy";
user.hobby = 'skydving';
user.premium = false;

const allKeys = Object.keys(user);
for (const item of allKeys) {
    console.log(`${item} : ${user[item]}`);
    
}
//2
const getObjectLength = (obj) => {
  const allProperties = Object.values(obj).length;
  return allProperties;
};
console.log(getObjectLength(user));

//3
const numOfWork = {
    Pavlo: 1,
    Vlad: 2,
    Polina: 3,
    Artem: 4,
}

const findBestEmployee = (employees) => {
    const entries = Object.entries(employees);
    let bestEmployee = entries[0] [0];
    let max = entries[0] [1];
    for (let i = 0; i < entries.length; i += 1){
        if (max < entries[i] [1]) {
            max = entries[i] [1];
            bestEmployee = entries[i] [0];
        }
    }
    return `Найпродуктивніший співробітник : ${bestEmployee}`;
}

console.log(findBestEmployee(numOfWork));


//4
const salary = {
    Pavlo: 1000,
    Vlad: 2000,
    Polina: 3000,
    Artem: 4000,
}

function countTotalSalary(employees) {
    let total = 0;
    const values = Object.values(employees)

    for (const elem of values) {
        total += elem
    }
    return total
}

console.log(countTotalSalary(salary))

//5 і 6
const list = [
  { name: 'Огірки', price: 1300, quantity: 4 },
  { name: 'Банан', price: 2700, quantity: 3 },
  { name: 'Кабачки', price: 400, quantity: 7 },
  { name: 'Морозиво', price: 1200, quantity: 2 },
];

const getAllPropValues = (arr, prop) => {
    let res = [];
    for (const elem of arr) {
        if (elem[prop] !== undefined) {
            res.push(elem[prop])
        }
    }
    return res;
}

console.log(getAllPropValues(list, "name"));
console.log(getAllPropValues(list, "price"));
console.log(getAllPropValues(list, "quantity"));

const calculateTotalPrice = (allProdcuts, productName) => {
    let totalPrice = 0;
    for (const item of allProdcuts) {
        if (item.name === productName) {
            totalPrice = item.price * item.quantity;
        }
    }
    return totalPrice;
}

console.log(calculateTotalPrice(list, 'Огірки'));
console.log(calculateTotalPrice(list, 'Банан'));
console.log(calculateTotalPrice(list, 'Кабачки'));
console.log(calculateTotalPrice(list, 'Морозиво'));