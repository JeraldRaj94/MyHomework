import {test} from "playwright/test"
test('File Upload using <Input type="file">',async ({page})=>{
    await page.goto('https://www.leafground.com/file.xhtml')
    //creating promise and event listener 
    const uploadFile = page.waitForEvent('filechooser')

    //Trigger action
    await page.locator('input[type="file"]').click()

    //resolving promise
    const uploadref = await uploadFile

    await uploadref.setFiles(['tests/homework/JERALD.docx'])
})