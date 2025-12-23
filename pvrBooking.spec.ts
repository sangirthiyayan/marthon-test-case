import test from '@playwright/test'
test('pvr cinemas',async({page})=>{
await page.goto("https://www.pvrcinemas.com/")
await page.getByRole('heading',{name:"Chennai"}).click()
await page.click("//span[text()='Cinema']")
await page.locator("//span[text()='Select Cinema']").click()
await page.locator("//span[text()='INOX The Marina Mall, OMR, Chennai']").click()
await page.locator("//span[contains(text(),'Tomorrow')]").click()
await page.locator("//span[text()='DHURANDHAR']").nth(1).click()
await page.locator("//span[text()='10:00 AM']").click()
await page.locator("button[aria-label='Submit']").click()
await page.getByRole('button',{name:'Accept'}).click()
await page.getByRole('button',{name:'Accept'}).click()
await page.locator("//span[text()='20']").nth(5).click()
const seatinfo = await page.locator(".seat-info").innerText()
console.log(`seat number you booked ${seatinfo}`);
const totalAmount = await page.locator(".grand-amount").innerText()
console.log(`Total amount of the ticket: ${totalAmount}`);
const title = await page.title()
console.log(`title of the page: ${title}`);

await page.getByRole('button',{name:"Proceed"}).click()



})







