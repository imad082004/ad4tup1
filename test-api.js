const API_KEY = '5091544ac3dc8a733efcbbbe0abb68e805d63be22f6b3f76';
const API_URL = 'https://ad4tube.com/api/v2';

async function test() {
  const formData = new URLSearchParams();
  formData.append('key', API_KEY);
  formData.append('action', 'add');
  formData.append('service', '2216');
  formData.append('link', 'https://www.instagram.com/netf304');
  formData.append('quantity', '1000');

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
      },
      body: formData.toString()
    });
    
    console.log("Status:", res.status);
    const text = await res.text();
    console.log("Response:", text);
  } catch (e) {
    console.error("Error:", e);
  }
}

test();
