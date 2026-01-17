const puppeteer=require("puppeteer");

async function scrapeQuotes(){

    const browser=await puppeteer.launch({headless:true});
    const page=await browser.newPage();

    await page.goto("http://quotes.toscrape.com/js/", {
        waitUntil: "networkidle2",
    });

    await page.waitForSelector(".quote");

    const quotes = await page.evaluate(()=>{

        const data=[];

        document.querySelectorAll(".quote").forEach((element)=>{
            const text=element.querySelector(".text").innerText;

            const author = element.querySelector(".author").innerText;

            const tags=[];

            element.querySelectorAll(".tag").forEach((tag)=>{
                tags.push(tag.innerText);
            });

            data.push({text,author,tags});
        })
        return data;
    });

    console.log(quotes);
  await browser.close();
}

scrapeQuotes();
