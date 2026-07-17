import { firefox,test } from "@playwright/test"
import { log } from "node:console"
test('browser launch', async()=>{

    const browser=await firefox.launch({channel:"firefox", headless:false} )
    const context=await browser.newContext()
    const page=await context.newPage()

    await page.goto("https://www.redbus.in/")
    console.log(await page.title())
    console.log(page.url())
    
})