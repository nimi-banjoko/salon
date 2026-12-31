// An array is a list
const styles = ["Cornrows", "Box braids", "Crochet", "Sew-in"];

// An object groups facts about one thing
const service = { name: "Cornrows", minutes: 90, price: 60 };

// A function is a reusable set of steps
function describe(item) {
  return item.name + " takes " + item.minutes + " minutes";
}

// A loop repeats for each item in a list
for (const style of styles) {
  console.log(style);
}

console.log(describe(service));