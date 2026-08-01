const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');

// Add stealth plugin to avoid being detected as a bot by Instagram
puppeteer.use(StealthPlugin());

// ==============================================================
// ⚠️ هام جداً: ضع معلومات حساب إنستغرام الوهمي هنا للتجربة
// لا تستخدم حسابك الشخصي أبداً!
// ==============================================================
const IG_USERNAME = 'YOUR_DUMMY_USERNAME'; // غير هذا
const IG_PASSWORD = 'YOUR_DUMMY_PASSWORD'; // غير هذا

async function startBot(targetLink) {
  console.log(`[Bot] Starting browser to process link: ${targetLink}`);
  
  // Launch the browser (headless: false so you can see it working!)
  const browser = await puppeteer.launch({
    headless: false, // نجعلها false لكي نرى المتصفح يفتح أمامنا
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,800']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });

    console.log('[Bot] Navigating to Instagram login page...');
    await page.goto('https://www.instagram.com/accounts/login/', { waitUntil: 'networkidle2' });

    // Wait for the username input field to appear
    await page.waitForSelector('input[name="username"]', { visible: true });

    console.log('[Bot] Typing credentials...');
    // Type username and password like a real human (with delays between keystrokes)
    await page.type('input[name="username"]', IG_USERNAME, { delay: 50 });
    await page.type('input[name="password"]', IG_PASSWORD, { delay: 50 });

    console.log('[Bot] Clicking login button...');
    await page.click('button[type="submit"]');

    // Wait for navigation after login (wait for the home icon or save info dialog)
    await page.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {});
    
    // Sometimes Instagram asks to "Save Your Login Info" or "Turn on Notifications"
    // We just wait 3 seconds to let things settle
    await new Promise(r => setTimeout(r, 3000));

    console.log(`[Bot] Navigating to target user link: ${targetLink}`);
    await page.goto(targetLink, { waitUntil: 'networkidle2' });

    // Wait for the Follow button to appear.
    // Instagram's follow button can have different text depending on the language (Follow, Suivre, متابعة)
    // We will look for a button that is likely the follow button (primary button on profile).
    // Usually it's a button containing text like "Follow" or it has a specific tag.
    
    console.log('[Bot] Waiting 3 seconds before clicking Follow...');
    await new Promise(r => setTimeout(r, 3000));

    console.log('[Bot] Looking for the Follow button...');
    // A simplified selector for the Follow button on profile pages (this selector changes frequently on IG)
    const followButton = await page.$('header section button');
    
    if (followButton) {
      console.log('[Bot] Found a button, clicking it!');
      await followButton.click();
      console.log('[Bot] Clicked! Successfully followed the user.');
    } else {
      console.log('[Bot] Could not find the follow button. Maybe already following?');
    }

    // Wait a bit to let the user see the result
    console.log('[Bot] Task finished. Keeping browser open for 5 seconds to view result...');
    await new Promise(r => setTimeout(r, 5000));

  } catch (error) {
    console.error('[Bot] Error during automation:', error);
  } finally {
    console.log('[Bot] Closing browser...');
    await browser.close();
  }
}

module.exports = { startBot };
