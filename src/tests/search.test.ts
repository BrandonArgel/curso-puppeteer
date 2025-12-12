import puppeteer, { Browser, Page } from 'puppeteer'
import path from 'path'

const userDataDir = path.join(process.cwd(), 'puppeteer_user_data')

// Declare variables out of the tests so they are available
// in the beforeEach and afterEach functions.
let browser: Browser
let page: Page

// Block 'describe' to group related tests
xdescribe('Google Search Functionality', () => {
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

	// TEST 1: Verify that a successful search can be performed
	test('Should navigate to Google and search for "Puppeteer"', async () => {
		// 1. Puppeteer actions (Navigation)
		const searchTerm = 'Puppeteer'

		await page.goto('https://www.google.com/', { waitUntil: 'networkidle0' })

		// 2. Locate the search field (using the name selector 'q') and type the text
		await page.type('textarea[name="q"]', searchTerm)

		// 3. Press Enter to initiate the search
		await page.keyboard.press('Enter')

		// 4. Wait a moment for the results to load
		await page.waitForNavigation({ waitUntil: 'networkidle0' })

		// 5. JEST ASSERTION: Verify that the URL is correct
		const currentUrl = page.url()

		// Jest verifies that the current URL contains the search term,
		// demonstrating that the action was successful.
		expect(currentUrl).toContain(searchTerm)
	}, 15000)
})
