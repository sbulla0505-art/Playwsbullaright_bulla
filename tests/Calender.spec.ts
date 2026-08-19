// // Hooks - A special method which performs a setup and tear down process.

// // test.beforeAll() - It will be executed before running any of the test cases.- db connect
// // test.beforeEach() - It will run before running each and every test. - Common steps for all the test cases
// // test() it is used to write test cases in playwright
// // test.afterEach() - It will run after running each and every test. - 
// // test.afterAll()  - It will be executed after execution of all the test cases. close db connect

// -----------------------------------------------------------------------------------
// import test from "@playwright/test";
// test.beforeEach(async({page})=>{
//     await page.goto('http://orangehrm.qedgetech.com/')
//     await page.locator('#txtUsername').fill('Admin')
//     await page.locator('#txtPassword').fill('Qedge123!@#')
//     await page.locator('#btnLogin').click()
//     console.log('Running in beforeach')
// })
// test('Click Admin',async({page})=>{
//     await page.locator('#menu_admin_viewAdminModule').click()
//     console.log('Executing Admin Test')
// })
// test('Click Pim',async({page})=>{
//     await page.locator('#menu_pim_viewPimModule').click()
//     console.log('Executing Pim Test')
// })
// test('Click Leave',async({page})=>{
//     await page.locator('#menu_leave_viewLeaveModule').click()
//     console.log('Executing Leave Test')
// })
// test.afterEach(async({page})=>{
//     page.close()
//     console.log('Running aftereach')
// })
// ---------------------------------------------------------------------------------







// import {test} from '@playwright/test'

// test.beforeAll(async ()=>{
//     console.log("Before ALl")
// })

// test.afterAll(async ()=>{
//     console.log("After ALl")
// })

// test.afterEach(async ()=>{
//     console.log("After each")
// })

// test.beforeEach(async ()=>{
//     console.log("Before Each")
// })

// test("Test1",async ()=>{
//     console.log("Test- 1")
// })

// test("Test2",async ()=>{
//     console.log("Test- 2")
// })

// test("Test3",async ()=>{
//     console.log("Test- 3")
// })
// -----------------------------------------------------------------
// import test from "@playwright/test";
// test.beforeEach(async ({page})=>{
//     await page.goto('http://orangehrm.qedgetech.com/')
//     await page.locator('#txtUsername').fill('Admin')
//     await page.locator('#txtPassword').fill('Qedge123!@#')
//     await page.locator('#btnLogin').click()
//     console.log('----Running in BeforeEach---------')
// })
// test('Checking Admin Test',async({page})=>{
//     await page.locator('#menu_admin_viewAdminModule').click()
//     console.log('Executing Admin Test')
// })
// test('Checking pim Test',async({page})=>{
//     await page.locator('#menu_pim_viewPimModule').click()
//     console.log('Executing Oim Test')
// })
// test('Checking leave Test',async({page})=>{
//     await page.locator('#menu_leave_viewLeaveModule').click()
//     console.log('Executing Leave Test')
// })
// test.afterEach(async({page})=>{
//     page.close()
//     console.log('----Running in AfterEach---------')
// })
// ----------------------------------------------------------------------------
// import test from "@playwright/test";
// test('Handling calender',async({page})=>{
//     const dob ='25/February/2020'
//     const[date,month,year] = dob.split('/')
//     await page.goto('https://jqueryui.com/datepicker/')
//     await page.waitForTimeout(3000)
//     const frame = page.frameLocator('.demo-frame')
//     //click date picker to open calender
//     await frame.locator('#datepicker').click()
//     //store year into one varibale
//     const calYear = frame.locator('.ui-datepicker-year')
//     //store cal month
//     const calMonth = frame.locator('.ui-datepicker-month')
//     while((await calYear.textContent()!= year)||( await calMonth.textContent()!=month))
//     {
//         //click prev button
//         await frame.getByTitle('Prev').click()

//     }
//     //click date in calender
//     await frame.locator(`//a[text()=${date}]`).click()
//     const selecteddate = await frame.locator('#datepicker').inputValue()
//     console.log(selecteddate)


// })
// ------------------------------------------------------------
import test, { expect } from "@playwright/test";
test('Handling Calender1',async({page})=>{
    const dob ='20-May-2000'
    const[date,month,year] = dob.split('-')
    console.log(date)
    console.log(month)
    console.log(year)
    await page.goto('https://flights.qedgetech.com/register.html')
    await page.waitForTimeout(3000)
    //click on date pickect textbox
    await page.locator('#popupDatepicker').click()
    //select year from year listbox
    await page.locator('.ui-datepicker-year').selectOption({label:year})
    await page.waitForTimeout(3000)
    //select month from calender
    await page.locator('.ui-datepicker-month').selectOption({label:month})
    await page.waitForTimeout(3000)
    await page.locator(`//a[text()=${date}]`).click({force:true})
    const dateselected = await page.locator('#popupDatepicker').inputValue()
    console.log(dateselected)
    await expect(page.locator('#popupDatepicker')).toHaveValue('20-05-2000')
    await page.waitForTimeout(3000)



})