/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateFreelancer() {
  return {
    name: getRandomElement(NAMES),
    occupation: getRandomElement(OCCUPATIONS),
    rate: getRandomInt(PRICE_RANGE.min, PRICE_RANGE.max),
  };
}
function averageRate(freelancers) {
  const total = freelancers.reduce(
    (sum, freelancer) => sum + freelancer.rate,
    0,
  );
  return total / freelancers.length;
}
function renderFreelancer(freelancer) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${freelancer.name}</td>
    <td>${freelancer.occupation}</td>
    <td>${freelancer.rate}</td>
  `;
  return tr;
}

function generateFreelancers(num) {
  const initialFreelancers = [];
  for (let i = 0; i < num; i++) {
    initialFreelancers.push(generateFreelancer());
  }
  return initialFreelancers;
}
const freelancers = generateFreelancers(NUM_FREELANCERS);
console.log(freelancers);

function renderFreelancers(freelancers) {
  const $app = document.querySelector("#app");
  $app.innerHTML = `<h1>Freelancer Forum</h1>
  <p>Average rate: ${averageRate(freelancers)}</p>
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Occupation</th>
        <th>Rate</th>
      </tr>
    </thead>
    <tbody id="FreelancerRows"></tbody>
  </table>`;

  $app
    .querySelector("#FreelancerRows")
    .replaceWith(...freelancers.map(renderFreelancer));
}

renderFreelancers(freelancers);
