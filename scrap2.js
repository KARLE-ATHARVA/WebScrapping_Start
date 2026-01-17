const axios = require("axios");
const cheerio = require("cheerio");

// Base URL of the website
const BASE_URL = "https://quotes.toscrape.com";

// This array will store ALL quotes from ALL pages
const quotes = [];

async function scrapeAllQuotes() {
  let currentURL = BASE_URL; // start from page 1

  while (currentURL) {
    console.log("Scraping:", currentURL);

    // 1️⃣ Fetch HTML of current page
    const { data } = await axios.get(currentURL);

    // 2️⃣ Load HTML into Cheerio (DOM-like structure)
    const $ = cheerio.load(data);

    // 3️⃣ Scrape quotes on THIS page
    $(".quote").each((i, element) => {
      const text = $(element).find(".text").text();
      const author = $(element).find(".author").text();

      const tags = [];
      $(element)
        .find(".tag")
        .each((j, tagEl) => {
          tags.push($(tagEl).text());
        });

      quotes.push({ text, author, tags });
    });

    // 4️⃣ Find the "Next" page link
    const nextPage = $(".next a").attr("href");

    // 5️⃣ Decide whether to continue or stop
    if (nextPage) {
      // Build full URL for next page
      currentURL = BASE_URL + nextPage;
    } else {
      // No next button → last page reached
      currentURL = null;
    }
  }

  // 6️⃣ All pages scraped
  console.log(`\nTotal quotes scraped: ${quotes.length}`);
  console.log(quotes);
}

// Start scraping
scrapeAllQuotes();
