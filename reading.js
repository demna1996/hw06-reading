// reading.js - a week of reading

let sum = 0;
let bigDays = 0;
let readingDays = 0;

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;

  if (day === 4) {
    console.log("Day 4: rest day");
    continue;
  }

  sum += pages;
  readingDays++;

  if (pages > 13) {
    bigDays++;
  }

  console.log(`Day ${day}: ${pages} pages`);
}

const average = sum / readingDays;

console.log("Total pages:", sum);
console.log("Days with more than 13 pages:", bigDays);
console.log("Average pages:", average);

let bookPages = 0;
let bookDays = 0;

while (bookPages < 200) {
  bookPages += 15;
  bookDays++;
}

console.log("Book finished in", bookDays, "days");
