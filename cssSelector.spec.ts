import { test} from "@playwright/test"
test("Learn CSS selector",async({page})=>{
    await page.goto("https://leaftaps.com/opentaps/control/main")
    //username with class locator

    await page.locator('.inputLogin').nth(0).fill('democsr2')
    //password with id
    await page.locator('#passsword').fill('crmsfa')
    //login button
    await page.locator('input[type="submit"]').click()
    //click CRM/SFA with id
    await page.locator('#button').click()

    //click leads
    await page.locator('a[href="/crmsfa/control/leadsMain"]').click()
    await page.waitForTimeout(2000)
    //click Create Lead
    await page.locator('a[href="/crmsfa/control/createLeadForm"]').click()
    await page.waitForTimeout(2000)

    //create lead details
    await page.locator('#createLeadForm_companyName').fill('Test Leaf')//with id
    await page.locator('#createLeadForm_firstName').fill('Jerald')//with id
    await page.locator('#createLeadForm_lastName').fill('Raj')//with id
    await page.locator('#createLeadForm_personalTitle').fill('Mr')//with id
    await page.locator('[name="generalProfTitle').fill('QA')//by value
    await page.locator('[name="annualrevenue').fill('500000')
    await page.locator('[name="departmentName').fill('Testing')
    await page.waitForTimeout(2000)

//dropdown
const sourceDropdown = page.locator('[name="dataSourceId"]>options')
const countDropdown = await sourceDropdown.count()
console.log("The dropdon count is",sourceDropdown)
for(let index=0;index<countDropdown;index++)
{
    console.log(await sourceDropdown.nth(index).innerText())   
}

//phone number
await page.locator('#createLeadForm_primaryPhoneNumber').fill('9600644956')
await page.waitForTimeout(2000)
//create Lead
await page.locator('.smallSubmit').click()//by class
    



})
