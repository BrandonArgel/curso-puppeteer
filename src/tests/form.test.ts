import puppeteer, { Browser, Page } from 'puppeteer'
import path from 'path'
import { sleep } from '../utils/sleep.ts'

const userDataDir = path.join(process.cwd(), 'puppeteer_user_data')

let browser: Browser
let page: Page

xdescribe('Fill out a form', () => {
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

	it('Test filling out a form', async () => {
		await page.goto('https://devexpress.github.io/testcafe/example/')

		await page.type('#developer-name', 'Brandon', { delay: 100 })
		await page.click('#remote-testing')
		await page.click('#traffic-markup-analysis')
		await page.click('#tried-test-cafe')
		await page.click('#slider > span')
		await page.type('#comments', 'Hello World', { delay: 100 })
		await page.click('#windows')
		await page.select('#preferred-interface', 'JavaScript API')
		await page.click('#submit-button')
    await sleep(2000)
	}, 350000)
})
