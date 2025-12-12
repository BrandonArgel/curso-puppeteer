import puppeteer from 'puppeteer'

async function runAutomation() {
  const browser = await puppeteer.launch({
    headless: "new",
  });
  console.log('Navegador iniciado...');

  const page = await browser.newPage();

  await page.goto('https://www.google.com/', {
    waitUntil: 'networkidle0' 
  });
  console.log('Navegación completa a Google.');

  await page.screenshot({ path: 'google_screenshot.png' });
  console.log('Captura de pantalla guardada como google_screenshot.png');

  await browser.close();
  console.log('Navegador cerrado. Proceso finalizado.');
}

runAutomation().catch(error => {
  console.error('Ocurrió un error en la automatización:', error);
  process.exit(1); 
});