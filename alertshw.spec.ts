import {test} from '@playwright/test'
test('Learn Alerts', async ({page}) => {

    await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm')
    const frame = page.frameLocator('#iframeResult')
    //Event listener for alert
    page.on('dialog', async alert => {
        console.log(alert.message())
        //accept the alert
        await alert.accept()
    })   

await frame.locator('button:text("Try it")').click()
})