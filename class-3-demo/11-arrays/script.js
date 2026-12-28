const colors = ["red", "green", "blue"];

console.log(colors[0]);      // red
console.log(colors.length);  // 3

colors.push("pink");      // add to end
colors.pop();             // remove from end
colors.unshift("black");  // add to start
colors.shift();           // remove from start

console.log(colors.includes("red")); // true
console.log(colors.indexOf("blue")); // 2
