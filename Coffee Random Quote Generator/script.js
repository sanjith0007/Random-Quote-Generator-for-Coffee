const quotes=[
  { text: "Coffee and love are best when they are hot.", author: "German Proverb" },
  { text: "I have measured out my life with coffee spoons.", author: "T. S. Eliot" },
  { text: "Even bad coffee is better than no coffee at all.", author: "David Lynch" },
  { text: "Adventure in life is good; consistency in coffee even better.", author: "Justina Chen" },
  { text: "I would rather suffer with coffee than be senseless.", author: "Napoleon Bonaparte" },
  { text: "As long as there was coffee in the world, how bad could things be?", author: "Cassandra Clare" },
  { text: "A mathematician is a device for turning coffee into theorems.", author: "Paul Erdős" },
  { text: "To me, the smell of fresh-made coffee is one of the greatest inventions.", author: "Hugh Jackman" },
  { text: "Good communication is just as stimulating as black coffee, and just as hard to sleep after.", author: "Anne Morrow Lindbergh" },
  { text: "Coffee is a language in itself.", author: "Jackie Chan" },
  { text: "Love is in the air, and it smells like coffee.", author: "Anonymous" },
  { text: "Coffee and love taste best when hot.", author: "Ethiopian Proverb" },
  { text: "Coffee first. Schemes later. Love somewhere in between.", author: "Leanna Renee Hieber" },
  { text: "Love and coffee are the best when they are strong.", author: "Anonymous" },
  { text: "Behind every successful woman is a substantial amount of coffee… and perhaps a little love.", author: "Stephanie Piro" },
  { text: "What on earth could be more luxurious than a sofa, a book, and a cup of coffee?", author: "Anthony Trollope" },
  { text: "Science may never come up with a better office communication system than the coffee break.", author: "Earl Wilson" },
  { text: "Coffee is the best thing to douse the sunrise with.", author: "Terri Guillemets" },
  { text: "When traveling with someone, take large doses of patience and tolerance with your morning coffee.", author: "Helen Hayes" },
  { text: "Coffee, the favorite drink of the civilized world.", author: "Thomas Jefferson" }
];

const quoteText=document.getElementById("quote");
const quoteAuthor=document.getElementById("author");
const newQuoteBtn=document.getElementById("new-quote");
const copyQuoteBtn=document.getElementById("copy-quote");

function getRandomQuote(){
    const randomIndex=Math.floor(Math.random()* quotes.length);
    return quotes[randomIndex];

}
function displayQuotes(){
    const quote=getRandomQuote();
    quoteText.textContent=quote.text;
    quoteAuthor.textContent=` -${quote.author}`
}

function copyQuote(){
    const textToCopy=`${quoteText.textContent}-${quoteAuthor.textContent}`
    navigator.clipboard.writeText(textToCopy).then(()=>{
        copyQuoteBtn.style.background="#27ae60"
        setTimeout(()=>{
            copyQuoteBtn.style.background= "#e74c3c";   
        },1000 );
    });
}

newQuoteBtn.addEventListener( "click",displayQuotes);
copyQuoteBtn.addEventListener("click",copyQuote);
displayQuotes();