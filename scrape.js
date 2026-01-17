const axios = require("axios");
const cheerio = require("cheerio");

const URL="https://books.toscrape.com/"

async function scrapeBook(){

    const { data } =await axios.get(URL);

    //Load HTML into DOM-like structure

    const $ = cheerio.load(data);

    const books= [];
    //by observation
    $(".product_pod").each((i,element)=>{

        const title = $(element).find("h3 a").attr("title");
        const price = $(element).find(".product_price").find(".price_color").text();

        books.push({title,price});
    });

    console.log(books);
}

scrapeBook();