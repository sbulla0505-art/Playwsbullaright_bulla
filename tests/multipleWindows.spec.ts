import test from "@playwright/test";

test('Handling multipleWindows',async({page})=>{
    await page.goto('https://gmail.com')
    await page.waitForTimeout(3000)
    //Wait for "popup" event to appear on the page -  page.waitForEvent("popup")
     page.waitForEvent('popup')
    //Identify and click on the element which is responsible for generate of "popup" event on the webpage
    await page.locator("a[target='_blank']").nth(1).click()
    //We can store the final result of const newPage = await page.waitForEvent("popup")
    const helppage = await page.waitForEvent('popup')
    await page.waitForLoadState()
     await helppage.locator('a[data-stats-id="accounts:community"]').click()
     console.log(await helppage.title())
       await page.waitForTimeout(3000)
       await helppage.close()
       await page.waitForTimeout(3000)
       //go back to parent enter username
       await page.bringToFront()
       await page.locator('#identifierId').fill('test@gmail.com')
       console.log(await page.title())
       await page.waitForTimeout(3000)

})
// --------------------------------------------------------------------------
// import test, { expect } from "@playwright/test";
// import path from "path";
// test('Upload single file',async({page})=>{
//     //store path of file which you want upload
//     const filepath =path.join(__dirname,"../TestData/Capture.PNG")
//     await page.goto('https://qa-practice.netlify.app/file-upload')
//     await page.waitForTimeout(3000)
//     //click upload button
//     await page.locator('#file_upload').setInputFiles(filepath)
//     await page.getByText('Submit',{exact:true}).click({force:true})
//     const message = await page.locator('#file_upload_response').textContent()
//     console.log(message)
//     await expect(page.locator('#file_upload_response')).toHaveText(/You have successfully uploaded/)
// })
// ------------------------------------------------------------------------------
// test('Multiple Files Upload',async({page})=>{
//     const filepath1 =path.join(__dirname,"../TestData/Capture.PNG")
//     const filepath2 =path.join(__dirname,"../TestData/Creating Prompt.txt")
//     const filepath3 =path.join(__dirname,"../TestData/EvengBatch.xlsx")
//     await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
//     await page.waitForTimeout(3000)
//     await page.locator('#filesToUpload').setInputFiles(
//         [filepath1,filepath2,filepath3])
//      const allfile = await page.locator('ul#fileList>li').allInnerTexts()
//      console.log(allfile)
     
// })
// ------------------------------------------------------------------------
// test("Handling file download scenario", async ({page})=>{
//     await page.goto("https://demoqa.com/upload-download")
//     const downloadResult = page.waitForEvent('download')
//    //  console.log(downloadResult);
//     await page.locator("#downloadButton").click()
//     await page.waitForTimeout(3000)
//     const download = await downloadResult
//    //  console.log(download);
//        const downloadDir = await path.join(__dirname,"../downloads")
//     console.log(downloadDir);
//        // C:\Users\pkroy\Videos\PWTSMay26\downloads\abcd.jpg
//     // suggestedFilename() - Return the downloaded file name
//     const fileName = await download.suggestedFilename()
//     console.log(fileName);
//      await page.waitForTimeout(3000)
//     const filePath = path.join(downloadDir, fileName)
//     console.log(filePath)
//  await page.waitForTimeout(3000)
//    // saveAs(filepath) - Copy the download to a user-specified path
//     await download.saveAs(filePath)
//  await page.waitForTimeout(3000)
//    await expect(filePath).toContain(fileName)
//     await page.waitForTimeout(3000)
// })
// -----------------------------------------------------------------------------
// Actions
// ----------------------------------------------
// 1.hover()it is used to mouse hover to any element in a webapge
// await page.locator('').hover()
// 2.dblclick() it is used to double click a button in webpage
// await page.locator('').dblclick()
// 3.click() it is used to double click a button in webpage
// await page.locator('').click({clickCount:2})
// 4.click() used to rgiht click on element in a webpage
// await page.locator('').click({'button':'right})
// 5.dragTo() when you want to drag source to target
// 6.scrollIntoViewIfNeeded() by default pw can scroll any element in web page
// ----------------------------------------------------------------------------------------

// import test, { expect } from "@playwright/test";
// test('Handling mouse hover',async({page})=>{
//     await page.goto('https://www.spicejet.com/')
//     await page.waitForTimeout(3000)
//     //mouse hover to addons
//     await page.getByText('Add-ons',{exact:true}).hover()
//     await page.waitForTimeout(3000)
//     const webtext = await page.getByTestId('test-id-Extra Seat').innerText()
//     console.log(webtext)
//     await expect(page.getByTestId('test-id-Extra Seat')).toBeVisible()
//     await page.waitForTimeout(3000)

// })
// ------------------------------------------------------------------------------------------
// test('Multiple mouse hover',async({page})=>{
//     await page.goto('https://www.myntra.com/')
//     await page.waitForTimeout(3000)
//     await page.locator("a[data-group='men']").hover()
//     await page.waitForTimeout(3000)
//     await page.locator('[href="/men-tshirts"]').click()
//     await page.waitForTimeout(3000)
//     await page.locator('a[data-group="kids"]').hover()
//     await page.waitForTimeout(3000)
//     await page.locator('a[data-reactid="423"]').click()
//     await page.locator('a[data-group="home"]').hover()
//     await page.waitForTimeout(3000)
//     await page.locator('a[href="/clocks"]').click()
// })


// -----------------------------------------------------------------------------
// import test, { expect } from "@playwright/test";
// test('Double cclick',async({page})=>{
//     await page.goto('https://qa-practice.netlify.app/double-click')
//     await page.waitForTimeout(3000)
//    // await page.locator('#double-click-btn').dblclick()
//     await page.locator('#double-click-btn').click({clickCount:2})
//     const webtext = await page.locator('#double-click-result').textContent()
//     console.log(webtext)
//     await expect(page.locator('#double-click-result')).toHaveText('Congrats, you double clicked!')
      
// })
// // ----------------------------------------------------------------------------------
// // test('Right click element',async({page})=>{
// //     await page.goto('https://demo.guru99.com/test/simple_context_menu.html')
// //     await page.waitForTimeout(3000)
// //     await page.getByText('right click me').click({'button':'right'})
// //     page.on('dialog',async(dialog)=>{
// //         const alerttype = dialog.type()
// //         console.log(alerttype)
// //         const alertmessage = dialog.message()
// //         console.log(alertmessage)
// //          await page.waitForTimeout(3000)
// //         dialog.accept()

// //     })
// //         await page.waitForTimeout(3000)
// //     await page.getByText('Delete',{exact:true}).click()
// //     await page.waitForTimeout(3000)
// // })

