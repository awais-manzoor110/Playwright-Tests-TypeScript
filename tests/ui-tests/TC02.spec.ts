import test, {expect} from '../../fixtures/basePages'

test('Verify broken image', async ({page, brokenimg, webtable}) => {
  await page.goto('/')
  await webtable.element_card()
  await brokenimg.brokenImage_option()
  const res = await page.request.get('/images/Toolsqa_1.jpg')
  // demoqa answers with 200 and an HTML page for this missing image, so check the type, not the status
  expect(res.headers()['content-type']).not.toContain('image')
})
