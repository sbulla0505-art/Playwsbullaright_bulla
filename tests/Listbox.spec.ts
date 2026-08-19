// <select class="browser-default custom-select" id="countries_dropdown_menu">
//               <option selected="">Select a country...</option>
//               <option value="Afganistan">Afghanistan</option>
//               <option value="Albania">Albania</option>
//               <option value="Algeria">Algeria</option>
                         
//             </select>
// --------------------------------------------------------------------------------
import test from "@playwright/test";

test('Handling single listbox',async({page})=>{
    await page.goto('https://www.ebay.com/')
    await page.waitForTimeout(3000)
    //select optin in listbox using values
    await page.locator('#gh-cat').selectOption('Coins & Paper Money')
    await page.waitForTimeout(3000)
    //select option from listbox using label
    await page.locator('#gh-cat').selectOption({label:'Health & Beauty'})
    await page.waitForTimeout(3000)
      //select option from listbox using value
      await page.locator('#gh-cat').selectOption({value:'1281'})
      await page.waitForTimeout(3000)
      //select option from listbox using index
      await page.locator('#gh-cat').selectOption({index:2})
      await page.waitForTimeout(3000)
})
// ---------------------------------------------------------------------------------------
// test('Handling Multioption listbox',async({page})=>{
//     await page.goto('file:///D:/MultiListboxHtmlpage.html')
//     await page.waitForTimeout(3000)
//     //select options using values
//     await page.locator("[name='multiSelection']").selectOption(['Yellow','purple'])
//     await page.waitForTimeout(3000)
//     //select options using value
//     await page.locator("[name='multiSelection']").selectOption([{value:'black'},{value:'blue'}])
//     await page.waitForTimeout(3000)
//     //select options using label
//     await page.locator("[name='multiSelection']").selectOption([{label:'silver'},{label:'brown'}])
//     await page.waitForTimeout(3000)
//     //select options using index
//     await page.locator("[name='multiSelection']").selectOption([{index:2},{index:0},{index:5}])
//     await page.waitForTimeout(3000)
//     ------------------------------------------------------------------------------------------------
// import test, { Locator } from "@playwright/test";

// test('Counting Items in listbox',async({page})=>{
//     await page.goto('https://qa-practice.netlify.app/register')
//     await page.waitForTimeout(3000)
//     //store listbox into one varibale
//     const element:Locator = page.locator('#countries_dropdown_menu')
//     //get all option tags from listbox
//     const all_Options = element.locator('option')
//     //count no of options
//     const count_options = await all_Options.all()
//     console.log(`No of options are ${count_options.length}`)
//     for (const eachoption of count_options) {
//         //print each option name
//         console.log((await eachoption.innerText()).trim())
//     }

// })
// -------------------------------------------------------------------------------------
// test('Count in multilistbox',async({page})=>{
//     await page.goto('file:///D:/MultiListboxHtmlpage.html')
//     await page.waitForTimeout(3000)
//     //store listbox
//     const mulilistbox:Locator = page.locator("[name='multiSelection']")
//     //get option from multilitbox
//     const all_Options = mulilistbox.locator('option')
//     const count_option = await all_Options.all()
//     console.log(`No of options in multilistbox ${count_option.length}`)
//     for (const eachoption of count_option) {
//         console.log(await eachoption.textContent())
//     }

// })
// })