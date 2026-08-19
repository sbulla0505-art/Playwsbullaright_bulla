// KeyBoard methods in playWright
// --------------------------------------------------------------------------
// await page.keyboard.press('Enter');
// await page.keyboard.press('Tab');
// await page.keyboard.press('ArrowDown');
// await page.keyboard.press('ArrowUp');
// await page.keyboard.press('ArrowLeft');
// await page.keyboard.press('ArrowRight');
// await page.keyboard.press('Escape');
// await page.keyboard.press('Backspace');
// await page.keyboard.press('Delete');
// await page.keyboard.down('Control');
// await page.keyboard.press('A');
// await page.keyboard.up('Control');
// await page.keyboard.type('Playwright Testing');
// await page.keyboard.insertText('Hello World');
// ----------------------------------------------------------------------
// import test from "@playwright/test";
// test('Handling keyboard',async({page})=>{
//     await page.goto('https://google.com')
//     await page.waitForTimeout(3000)
//     //enter some text in keyboard
//     await page.keyboard.type('PlayWright openings ')
//     //press down arrow for 5 times
//     for(let i=1;i<=5;i++)
//     {
//         await page.waitForTimeout(2000)
//         await page.keyboard.press('ArrowDown')
//     }
//     //press enter key 
//     await page.keyboard.press('Enter')
//     await page.waitForTimeout(3000)
// })
// -------------------------------------------------------------------------
// test('Handling Auto suggestions',async({page})=>{
//     await page.goto('https://google.com')
//     //enter some text in keyboard
//     await page.keyboard.type('PlayWright openings ')
//     await page.waitForTimeout(3000)
//     //get collection of all auto suggestions
//     const all_suggestions = page.locator("ul[role='listbox']>li")
//     //count no of items
//     const count_options= await all_suggestions.all()
//     console.log(`No of count ${count_options.length}`)
//     for (const element of count_options) {
//         console.log(await element.innerText())
//         //console.log(`${element}::${await element.innerText()}`)
        
//     }
// })
// ----------------------------------------------------------------------------------
import test, { expect, Locator } from "@playwright/test";
test('Handling Drag and Drop',async({page})=>{
    await page.goto('https://jqueryui.com/droppable/')
    await page.waitForTimeout(3000)
    //idetify iframe and store
    const frame = page.frameLocator('.demo-frame')
    const source = frame.locator('#draggable')
    const target = frame.locator('#droppable')
    await source.dragTo(target)
    await expect(frame.getByText('Dropped!').last()).toHaveText('Dropped!')
   await page.waitForTimeout(4000)
})
// -----------------------------------------------------------------------
// test('Drag and drop 1',async({page})=>{
//     await page.goto('https://the-internet.herokuapp.com/drag_and_drop')
//     await page.waitForTimeout(3000)
//     const source:Locator = page.locator('#column-a')
//     const target:Locator = page.locator('#column-b')
//     await source.dragTo(target)
//     await page.waitForTimeout(3000)
// })
// --------------------------------------------------------------------------
// how to handle hidden elements in a webpage
// -----------------------------------------------------------------------
// test('Handling hidden Elements',async({page})=>{
//     await page.goto('https://qa-practice.netlify.app/show-hide-element')
//     await page.waitForTimeout(3000)
//     await expect(page.locator('#hiddenText')).toBeVisible()
//     await page.waitForTimeout(3000)
//     await page.locator('#showHideBtn').click()
//      await page.waitForTimeout(3000)
//      //assert text to be hidden
//      await expect(page.locator('#hiddenText')).toBeHidden()
//       await page.waitForTimeout(3000)
//      await page.locator('#showHideBtn').click()
//       await page.waitForTimeout(3000)
//      await expect(page.locator('#hiddenText')).toBeVisible()
//      await page.waitForTimeout(3000)
// })
// ------------------------------------------------------------------------
// Handling Webtables
// ----------------------------------------------------------------------
// <table class="ws-table-all" id="customers">
//   <tbody>
// <tr>
//     <th>Company</th>
//     <th>Contact</th>
//     <th>Country</th>
//   </tr>
//   <tr>
//     <td>Alfreds Futterkiste</td>
//     <td>Maria Anders</td>
//     <td>Germany</td>
//   </tr>
//   <tr>
//     <td>Centro comercial Moctezuma</td>
//     <td>Francisco Chang</td>
//     <td>Mexico</td>
//   </tr>
//   <tr>
//     <td>Ernst Handel</td>
//     <td>Roland Mendel</td>
//     <td>Austria</td>
//   </tr>
//   <tr>
//     <td>Island Trading</td>
//     <td>Helen Bennett</td>
//     <td>UK</td>
//   </tr>
//   <tr>
//     <td>Laughing Bacchus Winecellars</td>
//     <td>Yoshi Tannamuri</td>
//     <td>Canada</td>
//   </tr>
//   <tr>
//     <td>Magazzini Alimentari Riuniti</td>
//     <td>Giovanni Rovelli</td>
//     <td>Italy</td>
//   </tr>
// </tbody></table>
