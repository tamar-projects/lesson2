// חלק ב

// ב1. אובייקט
const book = {
  title: "מבוך הבדולח",
  author: "מיה קינן",
  pages: 320,
  price: 60
};

console.log(`${book.title} - ${book.pages} עמודים`);
book.inStock = true;
book.price = 55;

// ב2. פונקציה שמחזירה HTML
function bookCard(b) {
  return `
    <div style="border: 2px solid #333; border-radius: 10px; padding: 10px 15px; width: 200px; background: #fff;">
      📘 <b>${b.title}</b><br/>
      ${b.author}<br/>
      ${b.pages} עמודים<br/>
      💰 ${b.price} ש"ח
    </div>
  `;
}

// ב3. פונקציה שמחזירה אובייקט
function createBook(title, author, pages, price = 50) {
  return {
    title: title,
    author: author,
    pages: pages,
    price: price,
    inStock: true
  };
}

const book2 = createBook("איסתרק", "מיה קינן", 640);

function renderBooks() {
  document.body.innerHTML = `
    <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 15px;">
      ${bookCard(book)}
      ${bookCard(book2)}
    </div>
    <button onclick="giveDiscount()">הנחה של 20% על הספר הראשון</button>
  `;
}

renderBooks();

// ב4. אובייקט עובר להפניה
function discount(b, percent) {
  b.price = Math.round(b.price * (1 - percent / 100));
}

function giveDiscount() {
  discount(book, 20);
  renderBooks();
}

function addOne(n) {
  n = n + 1;
}

let x = 5;
addOne(x);
console.log("x אחרי הפונקציה:", x);
