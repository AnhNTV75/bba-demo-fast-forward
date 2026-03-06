const numbers = [];
for (let i = 1; i <= 100; i++) {
  numbers.push(i);
}
console.log(numbers); //in ra mang 100 so

let count = 0;
for (let i = 0; i < numbers.length; i++) {
  for (let j = 0; j < i; j++) {
    if ((numbers[i] + numbers[j]) % 17 === 0) {
      total = numbers[i] + numbers[j];
      console.log(`(${numbers[i]}, ${numbers[j]}) = ${total}`);
      count++;
    }
  }
}
console.log(`Tổng số cặp: ${count}`);