import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCNxuqRwV-X61WWfsryWgZsRh_rzN8TXDg",
  authDomain: "loginsysemapp.firebaseapp.com",
  projectId: "loginsysemapp",
  storageBucket: "loginsysemapp.firebasestorage.app",
  messagingSenderId: "178764180657",
  appId: "1:178764180657:web:31be45534b3b8ed963c690"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// إضافة إضافة التخفي لتجنب كشف البوت
puppeteer.use(StealthPlugin());

// دالة لتوليد نصوص عشوائية (لليوزرنيم والباسوورد)
function generateRandomString(length) {
    const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

// دالة التأخير لتقليد سلوك الإنسان
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function createInstagramAccount() {
    // 1. توليد بيانات وهمية للحساب
    const randomSuffix = generateRandomString(6);
    const fakeUsername = `user_${randomSuffix}`;
    const fakePassword = `Pass!${generateRandomString(8)}`;
    const fakeEmail = `${fakeUsername}@gmail.com`;
    const fakeFullName = `John Doe ${randomSuffix}`;

    console.log('----------------------------------------');
    console.log(`🤖 Starting Instagram Account Creator Bot`);
    console.log(`👤 Target Username: ${fakeUsername}`);
    console.log(`📧 Target Email: ${fakeEmail}`);
    console.log('----------------------------------------');

    let browser;
    try {
        // 2. فتح المتصفح
        console.log('🌐 Opening browser...');
        const isHeadless = process.env.HEADLESS === 'true';
        
        // إعدادات المتصفح الأساسية
        const puppeteerArgs = ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,800'];
        
        // إضافة البروكسي (VPN) إذا قمت بإدخاله في الإعدادات
        if (process.env.PROXY_SERVER) {
            puppeteerArgs.push(`--proxy-server=${process.env.PROXY_SERVER}`);
            console.log(`🛡️ Connecting through Proxy/VPN...`);
        }

        browser = await puppeteer.launch({ 
            headless: isHeadless ? 'new' : false, 
            args: puppeteerArgs,
            defaultViewport: null
        });
        
        const page = await browser.newPage();
        
        // إدخال اسم المستخدم وكلمة السر الخاصة بالبروكسي (إذا كانت موجودة)
        if (process.env.PROXY_USERNAME && process.env.PROXY_PASSWORD) {
            await page.authenticate({
                username: process.env.PROXY_USERNAME,
                password: process.env.PROXY_PASSWORD
            });
        }
        
        // 3. الذهاب إلى صفحة التسجيل
        console.log('➡️ Navigating to Instagram signup page...');
        await page.goto('https://www.instagram.com/accounts/emailsignup/', { waitUntil: 'networkidle2' });
        await delay(3000);

        // 4. تعبئة البيانات ببطء
        console.log('✍️ Typing user information...');
        
        // كتابة الإيميل
        await page.waitForSelector('input[name="emailOrPhone"]');
        await page.type('input[name="emailOrPhone"]', fakeEmail, { delay: 150 });
        await delay(1000);

        // كتابة الاسم الكامل
        await page.type('input[name="fullName"]', fakeFullName, { delay: 120 });
        await delay(1000);

        // كتابة اليوزرنيم
        await page.type('input[name="username"]', fakeUsername, { delay: 180 });
        await delay(1000);

        // كتابة الباسوورد
        await page.type('input[name="password"]', fakePassword, { delay: 100 });
        await delay(2000);

        // 5. الضغط على زر التسجيل
        console.log('👆 Clicking Sign Up button...');
        // زر التسجيل غالباً ما يكون من نوع submit
        const signupButton = await page.$('button[type="submit"]');
        if (signupButton) {
            await signupButton.click();
            console.log('⏳ Waiting for Instagram response...');
            
            // ننتظر قليلاً لرؤية النتيجة (سيطلب تاريخ ميلاد أو رقم هاتف غالباً)
            await delay(7000);
        }

        // 6. حفظ الحساب في قاعدة البيانات (Firebase Firestore)
        console.log('💾 Saving account to Firebase Firestore...');
        const newAccountRef = await addDoc(collection(db, 'instagram_accounts'), {
            username: fakeUsername,
            password: fakePassword,
            email: fakeEmail,
            status: 'checkpoint', // نضع الحالة checkpoint لأن إنستغرام سيطلب رقم هاتف
            cookies: JSON.stringify(await page.cookies()), // حفظ الكوكيز الحالية
            created_at: serverTimestamp()
        });

        console.log('✅ Account successfully saved to Database!');
        console.log(`🆔 Database ID: ${newAccountRef.id}`);

    } catch (error) {
        console.error('❌ Error occurred:', error);
    } finally {
        if (browser) {
            console.log('🚪 Closing browser...');
            await browser.close();
        }
    }
}

// تشغيل البوت 10 مرات في كل دورة
async function runBot() {
    const BATCH_SIZE = 10;
    for (let i = 1; i <= BATCH_SIZE; i++) {
        console.log(`\n========================================`);
        console.log(`🔄 Starting account creation: ${i} / ${BATCH_SIZE}`);
        console.log(`========================================\n`);
        
        await createInstagramAccount();
        
        if (i < BATCH_SIZE) {
            console.log(`⏳ Waiting 15 seconds before creating the next account...`);
            await delay(15000); // استراحة 15 ثانية لتجنب الحظر السريع
        }
    }
    // لا يوجد حاجة لإغلاق الاتصال في Firebase لأنه يدير الاتصالات تلقائياً
    console.log(`🎉 Finished creating ${BATCH_SIZE} accounts successfully!`);
}

runBot();
