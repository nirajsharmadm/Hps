import {test,expect} from '@playwright/test';
test('public website and browser-local admin round trip',async({page},testInfo)=>{
 const errors:string[]=[]; page.on('pageerror',e=>errors.push(e.message));const failures:string[]=[];page.on('response',r=>{if(r.status()>=400)failures.push(r.url())});
 await page.goto('./');await expect(page.getByRole('heading',{level:1})).toHaveText('Where young minds grow.');
 await page.getByRole('button',{name:'Switch language'}).click();await expect(page.getByRole('heading',{level:1})).toHaveText('जहाँ नन्हे मन आगे बढ़ते हैं।');await page.getByRole('button',{name:'Switch language'}).click();
 if(testInfo.project.name!=='desktop'){await page.getByRole('button',{name:'Toggle menu'}).click();await page.getByRole('link',{name:'Academics',exact:true}).click()}
 await page.getByRole('button',{name:/Campus experience/}).click();await expect(page.getByRole('dialog')).toBeVisible();await page.getByRole('button',{name:'Close image'}).click();
 await page.getByLabel('Fictional parent name').fill('Test Parent');await page.getByLabel('Preferred class (sample)').selectOption('Class 3');await page.getByRole('button',{name:'Submit demo enquiry'}).click();await expect(page.getByRole('status')).toContainText('Saved');
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 await page.goto('./admin/');await page.getByRole('button',{name:'Enquiries',exact:true}).first().click();await expect(page.getByText('Test Parent')).toBeVisible();await page.getByLabel('Status for Test Parent').selectOption('Contacted');
 await page.getByRole('button',{name:'Notices',exact:true}).first().click();await page.getByLabel('English title').fill('Sample: Test notice');await page.getByLabel('Hindi title').fill('नमूना सूचना');await page.getByLabel('Date',{exact:true}).fill('2027-03-01');await page.getByRole('button',{name:'Publish notice'}).click();await expect(page.getByText('Sample: Test notice')).toBeVisible();
 await page.getByRole('button',{name:'Website',exact:true}).first().click();await page.getByLabel('English headline').fill('Learning for tomorrow.');await page.getByRole('button',{name:'Save changes'}).click();
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 await page.getByRole('link',{name:'View public website'}).click();await expect(page.getByRole('heading',{level:1})).toHaveText('Learning for tomorrow.');await expect(page.getByText('Sample: Test notice')).toBeVisible();expect(errors).toEqual([]);expect(failures).toEqual([]);
});

test('editorial hero responsiveness, video controls and font loading',async({page},testInfo)=>{
 await page.goto('./');
 const hero=page.locator('.editorial-hero'); const h1=hero.getByRole('heading',{level:1});
 await expect(h1).toBeVisible();
 await expect(page.locator('.editorial-header')).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 expect(await h1.evaluate(el=>el.getBoundingClientRect().top/window.innerHeight)).toBeLessThan(0.36);
 await page.evaluate(()=>document.fonts.ready);
 const style=await h1.evaluate(el=>{const c=getComputedStyle(el);return {size:c.fontSize,spacing:c.letterSpacing,line:c.lineHeight,font:c.fontFamily}});
 expect(style.size).toBe(testInfo.project.name==='mobile'?'48px':'80px');
 expect(style.spacing).toBe('-2.46px');
 expect(style.font).toContain('Instrument Serif');
 expect(await page.evaluate(()=>document.fonts.check('80px "Instrument Serif"')&&document.fonts.check('18px Inter'))).toBe(true);
 await expect(hero.getByRole('link',{name:'Explore admissions'})).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 const video=hero.locator('video');await expect(video).toHaveCount(1);
 await expect.poll(()=>video.evaluate(v=>{const el=v as HTMLVideoElement;return el.readyState>=2&&!el.paused})).toBe(true);
 await expect.poll(()=>video.evaluate(v=>{const el=v as HTMLVideoElement;return {width:el.videoWidth,height:el.videoHeight}})).toEqual({width:1920,height:1080});
 await hero.getByRole('button',{name:'Pause background video'}).click();await expect(video).toHaveCount(0);
 await hero.getByRole('button',{name:'Play background video'}).click();await expect(video).toHaveCount(1);
 await page.emulateMedia({reducedMotion:'reduce'});await expect(video).toHaveCount(0);
 await expect(h1).toHaveCSS('animation-name','none');
 await hero.getByRole('link',{name:'Explore admissions'}).click();await expect(page).toHaveURL(/#admissions$/);await expect(page.locator('.editorial-header')).toHaveClass(/is-scrolled/);
});
