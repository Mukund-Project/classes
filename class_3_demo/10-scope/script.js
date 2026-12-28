let total = 0;        // global: seen everywhere

function addTen() {
  const ten = 10;     // local: only inside { }
  total = total + ten;
}

addTen();
console.log(total);   // 10
console.log(ten);     // ReferenceError
