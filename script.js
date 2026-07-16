//დავალება #1: for ციკლის გამოყენებით დალოგეთ 1დან 20ის ჩათვლით ყველა ლუწი რიცხვის ჯამი

let sum = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
    sum += i;
  }
}
console.log(sum);

/*დავალება #2
შექმენით პროდუქტების მასივი: ["Laptop", "Phone", "Keyboard", "Mouse", "Monitor"]
prompt-ის საშუალებით ჰკითხეთ მომხმარებელს რომელი პროდუქტის შეძენა სურს
თუ პროდუქტი არსებობს მასივში, alert-ის დახმარებით გამოიტანეთ: პროდუქტი მოიძებნა. მისი ინდექსია: ...
თუ არ არსებობს აჩვენეთ შეტყობინება: ასეთი პროდუქტი ვერ მოიძებნა.*/

let product = ["Laptop", "Phone", "Keyboard", "Mouse", "Monitor"];
let choice = prompt(`რომელი პროდუქტის შეძენა გსურთ?`);
let index = product.indexOf(choice);

if (index !== -1) {
  alert(`პროდუქტი მოიძებნა. მისი ინდექსია: ${index}`);
} else {
  alert("ასეთი პროდუქტი ვერ მოიძებნა.");
}

//დავალება #3: შექმენით მასივი, რომელიც შეიცავს ობიექტებს. for ციკლის გამოყენებით: დაბეჭდეთ ყველა ფილმის სახელი.ასევე, დაბეჭდეთ მხოლოდ ის ფილმები, რომელთა რეიტინგი არის 8 ან მეტი და რამდენია ასეთი ფილმი.

const movies = [
  {
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
  },
  {
    title: "Inception",
    year: 2010,
    rating: 8.8,
  },
  {
    title: "The Batman",
    year: 2022,
    rating: 7.9,
  },
];
let length = movies.length;
for (let i = 0; i < length; i++) {
  console.log(movies[i].title);
}

for (let i = 0; i < length; i++) {
  if (movies[i].rating >= 8) {
    console.log(movies[i].title, movies[i].rating);
  }
}
