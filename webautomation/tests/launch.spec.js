const {test, expect} = require("@playwright/test")

test("Launch Browser and Dislpay Title and URL ", async({page})=>{
    await page.goto("https://sgtestinginstituteapp.onrender.com/")
    await page.waitForTimeout(3000)
})