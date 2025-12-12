import puppeteer, { Browser, ElementHandle, Page } from 'puppeteer'
import path from 'path'
import { sleep } from '../utils/sleep.ts'

const userDataDir = path.join(process.cwd(), 'puppeteer_user_data')

let browser: Browser
let page: Page

xdescribe('Waiting Types', () => {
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

    sleep(2000)
	})

	it('Test waitings types', async () => {
		await page.goto('https://demoqa.com/modal-dialogs', { waitUntil: 'networkidle0' })
		await page.waitForSelector('#showSmallModal', { visible: true })
		const button = await page.waitForSelector('#showSmallModal', { visible: true })
		if (button) {
			await button.click()
		}
		await page.waitForSelector('#closeSmallModal', { visible: true })
		const closeButton = await page.waitForSelector('#closeSmallModal', { visible: true })
		if (closeButton) {
			await closeButton.click()
		}
	})

	// XPath selector example
	it('Test waitForXPath', async () => {
		const smallModalXpath = "//*[@id='showLargeModal']"
		const smallModalButton = (await page.waitForXPath(smallModalXpath, {
			visible: true
		})) as ElementHandle<Element>

		if (smallModalButton) {
			await smallModalButton.click()
		}

		const closeModalXpath = "//*[@id='closeLargeModal']"

		const closeSmallModalButton = (await page.waitForXPath(closeModalXpath, {
			visible: true
		})) as ElementHandle<Element>

		if (closeSmallModalButton) {
			await closeSmallModalButton.click()
		}
	})

	it.only('Test waitForFunction', async () => {
		await page.goto('https://demoqa.com/progress-bar', { waitUntil: 'networkidle0' })
		await page.waitForSelector('#startStopButton', { visible: true })
		const startButton = await page.waitForSelector('#startStopButton', { visible: true })
		if (startButton) {
			await startButton.click()
		}

		// Wait for the progress bar to reach 100%
		await page.waitForFunction(() => {
			const progressBar = document.querySelector('#progressBar') as HTMLElement
			return progressBar && progressBar.style.width === '100%'
		})

		const stopButton = await page.waitForSelector('#startStopButton', { visible: true })
		if (stopButton) {
			await stopButton.click()
		}

	}, 30000)
})
