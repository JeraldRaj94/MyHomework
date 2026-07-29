import {test} from "@playwright/test"

test("Playwright Locator",async({page}) =>{
    
    await page.goto("https://leaftaps.com/opentaps/control/main")
    await page.getByRole('textbox',{name:"Username"}).fill("Demosalesmanager")
    await page.getByRole('textbox',{name:"Password"}).fill("crmsfa")
    await page.getByRole('button',{name:"Login"}).click()
   // await page.waitForTimeout(2000)
    
    //CRM/SFA
    await page.getByRole("link", {name:"CRM/SFA"}).click()
    //await page.waitForTimeout(2000)
    
    //Lead Creation
    await page.getByRole("link",{name:"Leads"}).click()
    await page.getByRole("link",{name:"Create Lead"}).click()

    await page.locator('#createLeadForm_companyName').fill("IWayy Solutions")
    await page.locator('#createLeadForm_firtName').fill("Jerald")
    await page.locator('#createLeadForm_lastName').fill("Raj")
    await page.locator('#createLeadForm_personalTitle').fill("Mr")
    await page.locator('#createLeadForm_generalProfTItle').fill("QA")
    await page.locator('#createLeadForm_annualRevenue').fill("500000")
    await page.locator('#createLeadForm_departmentName').fill("FInance")
    await page.locator('#createLeadForm_primaryPhoneNUmber').fill("9600644956")

//submit Lead
 await page.waitForTimeout(2000)
 await page.locator('.smallSubmit').click()
})