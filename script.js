const quotes = [
  { text: "Believe in yourself and all that you are.", author: "Christian D. Larson", category: "Inspiration" },
  { text: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown", category: "Success" },
  { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "Study" },
  { text: "Great things never come from comfort zones.", author: "Unknown", category: "Success" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown", category: "Inspiration" }
];

let currentQuotes = quotes;

function newQuote() {
  const randomIndex = Math.floor(Math.random() * currentQuotes.length);
  const quote = currentQuotes[randomIndex];
  document.getElementById("quoteText").textContent = `"${quote.text}"`;
  document.getElementById("quoteAuthor").textContent = `— ${quote.author}`;
}

function saveFavorite() {
  alert("Favorite saved (mock feature).");
}

function generateImage() {
  const quoteBox = document.getElementById("quoteBox");
  quoteBox.classList.add("exporting");

  html2canvas(quoteBox, {
    useCORS: true,
    backgroundColor: null
  }).then(canvas => {
    const link = document.createElement("a");
    link.download = "motivational-quote.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    quoteBox.classList.remove("exporting");
  });
}

function filterQuotesByCategory() {
  const category = document.getElementById("categorySelect").value;
  if (category === "All") {
    currentQuotes = quotes;
  } else {
    currentQuotes = quotes.filter(q => q.category === category);
  }
  newQuote();
}

function updateFont() {
  const selectedFont = document.getElementById("fontSelect").value;
  document.getElementById("quoteBox").style.fontFamily = selectedFont;
}

function updateColor() {
  const color = document.getElementById("colorPicker").value;
  document.getElementById("quoteText").style.color = color;
  document.getElementById("quoteAuthor").style.color = color;
}

function setBackground(event) {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = function (e) {
    document.body.style.backgroundImage = `url('${e.target.result}')`;
  };
  reader.readAsDataURL(file);
}

document.addEventListener("DOMContentLoaded", newQuote);
