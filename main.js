let input = document.querySelector("#value");
let btn = document.querySelector("button");

let change = [
  {name: "hundreds", value: 100},
  {name: "fifties", value: 50},
  {name: "twenties", value: 20},
  {name: "ones", value: 1},
  {name: "quarters", value: 0.25},
  {name: "dimes", value: 0.1},
  {name: "nickles", value: 0.05},
];

function Calculate() {
  let amount = parseFloat(input.value);

  change.forEach((money) => {
    let calc = Math.floor(amount / money.value);

    amount = amount - calc * money.value;

    document.querySelector(`.${money.name}`).textContent =  "You need to give" + " " + calc + " " + money.name;
  });
}

btn.addEventListener("click", Calculate);
