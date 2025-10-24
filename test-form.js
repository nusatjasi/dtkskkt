const puppeteer = require('puppeteer');

async function testForm() {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();
  
  try {
    // Test form page
    await page.goto('http://127.0.0.1:3000/usulan-desa/form/desa-1761226490416-upgnp4');
    await page.waitForSelector('text/Form Usulan Desa', { timeout: 10000 });
    console.log('✅ Form page loaded successfully');
    
    // Test login
    await page.type('input[placeholder="Masukkan password"]', '3CK9MCAN');
    await page.click('button:has-text("Masuk")');
    await page.waitForSelector('text/Data Usulan Bansos', { timeout: 5000 });
    console.log('✅ Login successful');
    
    // Test form submission
    await page.type('input[placeholder="Jumlah Jiwa"]', '150');
    await page.type('input[placeholder="Jumlah KK"]', '40');
    await page.click('button:has-text("Simpan Data")');
    await page.waitForSelector('text/Data Berhasil Disimpan', { timeout: 5000 });
    console.log('✅ Form submission successful');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await browser.close();
  }
}

testForm();