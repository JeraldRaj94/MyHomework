import {test} from '@playwright/test'
test('Learn Windows',async ({page,context})=>{
    await page.goto('https://leafground.com/window.xhtml')
await page.locator('//span[text()="Open"]').click()
//EVent listener for new window
const parentwindow = context.waitForEvent('page')
//await page.locator('//http://www.w3.org/1999/xhtml").click()

const childwindow = await parentwindow

await page.locator('//input[@id="E-mail Address"]').fill('testleaf@example.com')


await childwindow.close()
await page.bringToFront()
await page.locator('//span[text()="Open Multiple"]').click()
console.log('No. of windows opened:', context.pages().length)
})