// Handling Listbox Which are having div tag
// -------------------------------------------------------------------------
// import test from "@playwright/test";
// test('Handling non select listbox',async({page})=>{
// await page.goto('https://gmail.com')
// await page.waitForTimeout(3000)
// //identify listbox and click on it
// await page.locator('div.VfPpkd-aPP78e').click()
// await page.waitForTimeout(3000)
// await page.locator("ul[jsname='rymPhb'] li:nth-child(20)").click()
// await page.waitForTimeout(3000)
// const listbox = page.locator("ul[jsname='rymPhb'] li")
// const count_options = await listbox.allInnerTexts()
// console.log(`No of options are ${count_options.length}`)
// for (const element of count_options) {
//     console.log(element)
// }
// })
// --------------------------------------------------------------------------------------
// Handling Alert
// --------------------------------------------------------------------------------------------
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
// -------------------------------------------------------------------------------------
// Handling confirm
// -----------------------------------------------------------------------------------------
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
// ---------------------------------------------------------------------
// Handling prompt
// =========================================================================
import test, { expect } from "@playwright/test";

test('Handling confirm',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.waitForTimeout(3000)
    page.on('dialog',async(dialog)=>{
        //cap[ture alert type
        const alerttype = dialog.type()
        console.log(alerttype)
        //capture error message
        const err_mess = dialog.message()
        console.log(err_mess)
        await page.waitForTimeout(3000)
        dialog.dismiss()

    })
    await page.getByText('Click for JS Confirm').click()
    const webtext = await page.locator('#result').textContent()
    console.log(webtext)
    await expect(page.locator('#result')).toBeVisible()

})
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