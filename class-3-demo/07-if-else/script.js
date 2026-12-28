const marks = 72;

if (marks >= 90) {
  console.log("A grade");
} else if (marks >= 60) {
  console.log("B grade");
} else {
  console.log("Keep practising");
}

// falsy values count as false
const userName = "";
if (!userName) {
  console.log("Please enter a name");
}

// switch: one value, many cases
const day = "sat";
switch (day) {
  case "sat":
  case "sun":
    console.log("Weekend");
    break;
  default:
    console.log("Weekday");
}
