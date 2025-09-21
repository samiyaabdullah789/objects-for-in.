// 4.Exploring Objects with for...in Loop
const myObject = {
  item1: "Apple",
  item2: "Banana",
  item3: "Cherry"
};

for (const key in myObject) {
  console.log(key + ":", myObject[key]);
}
