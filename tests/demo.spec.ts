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

test('editorial hero responsiveness, smooth camera and font loading',async({page},testInfo)=>{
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
 const camera=hero.locator('.editorial-hero-poster');
 await expect(page.locator('.gallery-item .scene-0')).toHaveCSS('background-image',/campus-gallery-photo[^/]*\.webp/);
 await expect(camera).toHaveCSS('animation-name','editorial-camera');
 await expect(camera).toHaveCSS('animation-duration','7s');
 await expect(camera).toHaveCSS('animation-timing-function','ease-in-out');
 await expect(camera).toHaveCSS('animation-direction','alternate');
 await expect(camera).toHaveCSS('animation-iteration-count','infinite');
 await expect(camera).toHaveCSS('background-image',testInfo.project.name==='mobile'?/hero-campus-photo(?!-[48]k)[^/]*\.webp/:/hero-campus-photo-4k[^/]*\.webp/);
 if(testInfo.project.name==='desktop'){
  await page.setViewportSize({width:1920,height:1080});
  await expect(camera).toHaveCSS('background-image',/hero-campus-photo-8k[^/]*\.webp/);
  const dimensions=await camera.evaluate(async el=>{const src=getComputedStyle(el).backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];if(!src)throw new Error('No hero background');const img=new Image();img.src=src;await img.decode();return {width:img.naturalWidth,height:img.naturalHeight}});
  expect(dimensions).toEqual({width:7680,height:5118});
 }
 const initial=await camera.evaluate(el=>getComputedStyle(el).transform);
 await expect.poll(()=>camera.evaluate(el=>getComputedStyle(el).transform)).not.toBe(initial);
 await expect(hero.locator('video')).toHaveCount(0);
 await expect(hero.locator('.editorial-video-toggle')).toHaveCount(0);
 await page.emulateMedia({reducedMotion:'reduce'});await expect(camera).toHaveCSS('animation-name','none');await expect(camera).toHaveCSS('transform','none');
 await expect(h1).toHaveCSS('animation-name','none');
 await hero.getByRole('link',{name:'Explore admissions'}).click();await expect(page).toHaveURL(/#admissions$/);await expect(page.locator('.editorial-header')).toHaveClass(/is-scrolled/);
});
