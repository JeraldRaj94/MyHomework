import{test} from "@playwright/test"
test('Xpathselector',async ({page}) => {
    await page.goto("https://login.salesforce.com/?locale=in")
    await page.locator('//input[@id="username"]').fill("dilipkumar.rajendran@testleaf.com")
    await page.locator('//input[@id="password"]').fill("TestLeaf@2025")
    await page.locator('//input[@id="Login"]').click()
    await page.waitForTimeout(2000)

    await page.locator('//button[@title="App Launcher"]').click()
    await page.locator('//button[@aria-label="View All Applications"]').click()
    await page.locator('//input[@placeholder="Search apps or items..."]').fill("Accounts")
    await page.locator('//mark[contains(text(),"Accounts")]').click()
     await page.waitForTimeout(3000)
   
     //new account creation
    await page.locator('//div[text()="New"]').click()
    await page.locator('//input[@name="Name"]').fill("Current Accounts")
    await page.locator('//button[@aria-label="Type"]').click()
    await page.locator('//span[text()="Analyst"]').click()
    await page.locator('//button[@aria-label="Industry"]').click()
    await page.locator('//span[text()="Banking"][1]').click()
    await page.locator('//button[text()="Save"]').click()

    //To verify
    await page.locator('//input[@title="Accounts"]').click()


    
})