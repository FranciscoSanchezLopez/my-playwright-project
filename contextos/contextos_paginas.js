/*
1. iniciar un navegador
2. abrir dos contextos
   paga google
   para wikipedia
3. abrir una nueva pestaña en cada contexto
4. realizar operaciones basicas en ambas paginas
*/
const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: false });

    // Contexto para Google
    const googleContext = await browser.newContext();
    const googlePage = await googleContext.newPage();
    await googlePage.goto('https://www.google.com');
    await googlePage.waitForTimeout(2000); // Esperar 2 segundos
    console.log("contexto 1 de Google abierto")
    await googleContext.close();

    // Contexto para Wikipedia
    const wikipediaContext = await browser.newContext();
    const wikipediaPage = await wikipediaContext.newPage();
    await wikipediaPage.goto('https://www.wikipedia.org');
    await wikipediaPage.waitForTimeout(2000);
    console.log("contexto 2 de Wikipedia abierto")

    await browser.close();
    console.log("navegador cerrado");
})();
