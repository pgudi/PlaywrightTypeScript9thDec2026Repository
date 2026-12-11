const {test, expect} = require("@playwright/test")

test("Playwright First Test", async function show(){
    await console.log("demo2.spec.js File :- Playwright First Test using Named Function")
})

test("Playwright Second Test", async function(){
    console.log("demo2.spec.js File :- Playwright Second Test using Ananymous Function")
})

test("Playwright Third Test", async ()=>{
    console.log("demo2.spec.js File :- Playwright Third Test using Arrow Function")
})