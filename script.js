// SyntaxError
// if (true) {
//   console.log("Your in running");
// }
//ReferenceError

// console.log(age)

//runtime error
// let person = null;

// console.log(person.name);

const car = {
  name: "Audi A8",
  models: ["2021", "2022", "2023"],
  showName() {
    this.models.forEach((model) => {
      console.log(this.name + " " + model);
    });
  },
};
car.showName();

console.log("add New To GitHub");
