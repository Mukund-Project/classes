const prices = [100, 250, 40];

prices.forEach(p => console.log(p));

const doubled = prices.map(p => p * 2);
console.log(doubled); // [200, 500, 80]

const cheap = prices.filter(p => p < 200);
console.log(cheap);   // [100, 40]

const total = prices.reduce(
  (sum, p) => sum + p, 0);
console.log(total);   // 390
