import {test,expect} from '@playwright/test';
test('public website and browser-local admin round trip',async({page},testInfo)=>{
 const errors:string[]=[]; page.on('pageerror',e=>errors.push(e.message));const failures:string[]=[];page.on('response',r=>{if(r.status()>=400)failures.push(r.url())});
 await page.goto('./');await expect(page.getByRole('heading',{level:1})).toHaveText('A brighter tomorrow starts here.');
 await page.getByRole('button',{name:'Switch language'}).click();await expect(page.getByRole('heading',{level:1})).toHaveText('उज्ज्वल भविष्य की शुरुआत यहाँ से।');await page.getByRole('button',{name:'Switch language'}).click();
 if(testInfo.project.name==='mobile'){await page.getByRole('button',{name:'Toggle menu'}).click();await page.getByRole('link',{name:'Academics',exact:true}).click()}
 await page.getByRole('button',{name:/Campus experience/}).click();await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('button',{name:'Close image'}).click();
 await page.getByLabel('Fictional parent name').fill('Test Parent');await page.getByLabel('Preferred class (sample)').selectOption('Class 3');await page.getByRole('button',{name:'Submit demo enquiry'}).click();await expect(page.getByRole('status')).toContainText('Saved');
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 await page.goto('./admin/');await page.getByRole('button',{name:'Enquiries',exact:true}).first().click();await expect(page.getByText('Test Parent')).toBeVisible();await page.getByLabel('Status for Test Parent').selectOption('Contacted');
 await page.getByRole('button',{name:'Notices',exact:true}).first().click();await page.getByLabel('English title').fill('Sample: Test notice');await page.getByLabel('Hindi title').fill('नमूना सूचना');await page.getByLabel('Date',{exact:true}).fill('2027-03-01');await page.getByRole('button',{name:'Publish notice'}).click();await expect(page.getByText('Sample: Test notice')).toBeVisible();
 await page.getByRole('button',{name:'Website',exact:true}).first().click();await page.getByLabel('English headline').fill('Learning for tomorrow.');await page.getByRole('button',{name:'Save changes'}).click();
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 await page.getByRole('link',{name:'View public website'}).click();await expect(page.getByRole('heading',{level:1})).toHaveText('Learning for tomorrow.');await expect(page.getByText('Sample: Test notice')).toBeVisible();expect(errors).toEqual([]);expect(failures).toEqual([]);
});
