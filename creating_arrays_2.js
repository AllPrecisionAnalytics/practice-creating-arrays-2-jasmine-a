let first_array = Array(7).fill('Hello');
console.log(first_array);


first_array = first_array.fill('Hi',0,3);
console.log(first_array);

let second_array = Array(5).fill(0);
second_array = second_array.map((_, i) => i * 10);
console.log(second_array);
