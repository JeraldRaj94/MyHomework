import {test} from "@playwright/test"
test('storageState',async({page}) => {
    await page.goto("https://leaftaps.com/opentaps/control/main")
   await page.getByRole('textbox',{name:"Username"}).fill("demoCSR2")
        await page.getByRole('textbox',{name:"Password"}).fill("crmsfa")
     await page.getByRole('button',{name:"Log In"}).click()
     await page.waitForTimeout(20000)
     
     await page.context().storageState({path:'playwright/.auth/user.json'})
})