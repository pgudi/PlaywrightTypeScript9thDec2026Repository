//import {test, expect} from "@playwright/test"
const {test, expect} = require("@playwright/test")

test("First Playwright Test", function display(){
    console.log("Welcome to First Playwright Test using Named Function")
})

test("Second Playwright Test", function(){
    console.log("Welcome to Second Playwright Test using Anonymous Function")
})

test("Third Playwright Test",()=>{
    console.log("Welcome to Third Playwright Test using Arrow Function")
})