// reading.js - კითხვის ერთი კვირა
let sum = 0;
let bigDays = 0;
let bigSum = 0;

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;
  sum += pages; 

  if (day === 4) {
    console.log("დღე 4: დასვენების დღე");
    continue;
    console.log(day);
  }

  if (pages > 13) {
    bigDays++;
    bigSum += pages;
  }
}

console.log(`კვირის ჯამი: ${sum} გვერდი`);
console.log(`13-ზე მეტი გვერდის დღეები: ${bigDays}`);
console.log(`საშუალო: ${bigSum / bigDays} გვერდი`);
 
const bookPages = 200;
const perDay = 15;
let read = 0;
let bookDays = 0;

while (read < bookPages) {
  read += perDay;
  bookDays++;
}

console.log(`200-გვერდიანი წიგნი დამთავრდება ${bookDays} დღეში`);
