import {test} from '@playwright/test'

test('flipkart',async ({page}) => {
    await page.goto('https://www.flipkart.com/')
    
})