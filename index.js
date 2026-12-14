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

function generateFreelancers(num) {
  const freelancers = [];
  for (let i = 0; i < num; i++) {
    freelancers.push(generateFreelancer());
  }
  return freelancers;
}

const freelancers = generateFreelancers(NUM_FREELANCERS);
console.log(freelancers);
