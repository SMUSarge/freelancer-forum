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
  const freelancers = [];
  for (let i = 0; i < num; i++) {
    freelancers.push(generateFreelancer());
  }
  return freelancers;
}

const freelancers = generateFreelancers(NUM_FREELANCERS);
console.log(freelancers);

function render(freelancers) {
  const $app = document.querySelector("#app");
  $app.innerHTML = `<tbody id="FreelancerRows"></tbody>`;
  $app
    .querySelector("#FreelancerRows")
    .replaceWith(...freelancers.map(renderFreelancer));
}

render(freelancers);
