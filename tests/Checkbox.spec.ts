//script to count no of checkboxes and print each check box name
// import test, { Locator } from "@playwright/test";

// test('Handling Checkbox',async({page})=>{
//     await page.goto('file:///D:/checkbox_1.html')
//     await page.waitForTimeout(3000)
//     //store all checkboxes
//     const checkboxes:Locator = page.locator("input[type='checkbox']")
//     //count no of checkboxes
//     const check_count = await checkboxes.count()
//     console.log(`No of checkboxes are ${check_count}`)
//     for(let i=0;i<check_count;i++)
//     {
//         //check each check box status
//         const eachcheckboxstatus:boolean = await checkboxes.nth(i).isChecked()
//         //get each checkbox name
//         const checkboxname = await checkboxes.nth(i).getAttribute('value')
//         console.log(`${eachcheckboxstatus}:${checkboxname}`)
//         if(eachcheckboxstatus)
//         {
//             await checkboxes.nth(i).uncheck()

//         }
//         else{
//              await checkboxes.nth(i).check()
//         }
//         await page.waitForTimeout(3000)

//     }


// })
// --------------------------------------------------------------------------------
// script to count no of radio button and print each radio name
// -----------------------------------------------------------------------
// test('Radio button ',async({page})=>{
//     await page.goto('https://testkru.com/Elements/RadioButtons')
//     await page.waitForTimeout(3000)
//     const radiobuttons = page.locator("input[type='radio']")
//     const count = await radiobuttons.count()
//     console.log(count)
//     const  allradio = await page.locator("div.mt-2.row.text-dark div.col-6 label").allInnerTexts()
//     console.log(allradio)
// })
// ------------------------------------------------------------------------------------------------

// import test, { FrameLocator } from "@playwright/test";
// test('Handling iframes',async({page})=>{
//     await page.goto('https://jqueryui.com/tabs/')
//     await page.waitForTimeout(3000)
//     //identify iframe and store to one varibale
//     const frame:FrameLocator = page.frameLocator('.demo-frame')
//     //if you want to perform any action inside frame we need to take help of frame varibale
//     //click on new tab in iframe
//     await frame.locator('a#ui-id-2').click()
//     await page.waitForTimeout(3000)
//     //capture text
//     const frameText1:string = await frame.locator('#tabs-1').innerText()
//     console.log(frameText1)
//     await frame.locator('a#ui-id-3').click()
//     await page.waitForTimeout(3000)
//     //capture text
//     const frameText2:string = await frame.locator('#tabs-3').innerText()
//     console.log(frameText2)
//     await page.waitForTimeout(3000)
//     //click button in main html page
//     await page.getByText('Button',{exact:true}).click({force:true})
//     await page.waitForTimeout(3000)
// })
// ---------------------------------------------------------------------------
import test, { expect, Locator } from "@playwright/test";
test('Handling checkbox',async({page})=>{
    await page.goto('https://mail.rediff.com/cgi-bin/login.cgi')
    await page.waitForTimeout(3000)
    //verify checkbox is checked or uncheked
    const checkbox:Locator = page.locator('input#remember')
    const elemntStatus : boolean = await checkbox.isChecked()
    //assert that checkbox is checked
    await expect(checkbox).toBeChecked({checked:true})
    console.log(`Checkbox status :${elemntStatus}`)
    //uncheck check box from selection
    await checkbox.uncheck()
    await page.waitForTimeout(3000)
    //assert it checkbox not tobe checked
    await expect(checkbox).not.toBeChecked()
    await page.waitForTimeout(3000)

})
// -------------------------------------------------------------------------------
// import test, { expect } from "@playwright/test";
// test('Handling Alert',async({page})=>{
//     await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
//     await page.waitForTimeout(3000)
//     page.on('dialog',async(dialog)=>{
//         //get alert type
//         const alertytpe = dialog.type()
//         //get dialog message
//         const alertmessage = dialog.message()
//         console.log(alertytpe)
//         console.log(alertmessage)
//         await page.waitForTimeout(4000)
//         dialog.accept()

//     })
//     await page.getByText('Click for JS Alert').click()
//     await page.waitForTimeout(3000)
//     const webtext = await page.locator('#result').textContent()
//     console.log(webtext)
//     await expect(page.locator('#result')).toContainText(/You successfully/)

// })
// -----------------------------------------------------------------------------------
// import test, { expect } from "@playwright/test";

// test('Handling confirm',async({page})=>{
//     await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
//     await page.waitForTimeout(3000)
//     page.on('dialog',async(dialog)=>{
//         //cap[ture alert type
//         const alerttype = dialog.type()
//         console.log(alerttype)
//         //capture error message
//         const err_mess = dialog.message()
//         console.log(err_mess)
//         await page.waitForTimeout(3000)
//         dialog.dismiss()

//     })
//     await page.getByText('Click for JS Confirm').click()
//     const webtext = await page.locator('#result').textContent()
//     console.log(webtext)
//     await expect(page.locator('#result')).toBeVisible()

// })
// -----------------------------------------------------------------------------
// test('Handling prompt',async({page})=>{
//     await page.goto('')
//     await page.waitForTimeout(3000)
//     page.on('dialog',async(dialog)=>{
//         const alerttype = dialog.type()
//         console.log(alerttype)
//         const alermess = dialog.message()
//         console.log(alermess)
//         await page.waitForTimeout(3000)
//         dialog.accept('Akhilesh Hello')

//     })
//     await page.getByText('Click for JS Prompt').click()
//     const webtext = await page.locator('#result').innerText()
//     console.log(webtext)
//     await expect(page.locator('#result')).toHaveText(/You entered:/)

// })
