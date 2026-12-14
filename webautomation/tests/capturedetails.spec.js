const {test, expect} = require("@playwright/test")

test("Launch Browser and Dislpay Title and URL ", async({page})=>{
    await page.goto("https://sgtestinginstituteapp.onrender.com/")
    await page.waitForTimeout(3000)
    // Title of the Application
    let title=await page.title()
    console.log("Title :"+title)
    //URL of the Application
    let url=await page.url()
    console.log("URL :"+url)

})