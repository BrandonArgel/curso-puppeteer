import puppeteer, { Browser, Page } from 'puppeteer'
import path from 'path'

const userDataDir = path.join(process.cwd(), 'puppeteer_user_data')

let browser: Browser
let page: Page

describe('Extracting information', () => {
	beforeAll(async () => {
		browser = await puppeteer.launch({
			headless: false,
			slowMo: 100,
			defaultViewport: null,
			args: [`--user-data-dir=${userDataDir}`, '--no-sandbox', '--disable-dev-shm-usage']
		})
		page = await browser.newPage()
	})

	afterAll(async () => {
		if (browser) {
			await browser.close()
		}
	})

	it('Extracting title of the page and the URL', async () => {
		await page.goto('https://platzi.com')
		const title = await page.title()
		const url = page.url()
		console.log('Title:', title)
		console.log('URL:', url)
	})

	it('Extracting text content from an element', async () => {
		await page.goto('https://platzi.com')

		const selector =
			'#micro-ui\.public-header > div > div.styles-module_PublicHeader__Right__B-9kY > div:nth-child(4) > button'

		// 1
		const buttonText = await page.$eval(selector, (el) => el.textContent?.trim() || '')
		console.log('Button Text 1:', buttonText)

		// 2
		const buttonHandle = await page.$(selector)
		if (buttonHandle) {
			const buttonText = await buttonHandle.evaluate((element) => element.innerText)

			console.log(`Button Text 2: ${buttonText.trim()}`)

			await buttonHandle.dispose()
		}
	})
})
