import {test,expect} from "@playwright/test"
test.use(
    {
        storageState: 'playwright/.auth/user.json'
    }
)
test("Storage state", async ({page}) => {
    await page.goto('https://leaftaps.com/opentaps/control/main')
    
    await page.locator('.crmsfa').click()
    expect(await page.url()).toContain('https://leaftaps.com/crmsfa/control/main?LoginKey=') 
})
   
    
