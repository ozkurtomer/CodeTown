// Captures README screenshots and an animated GIF of the live demo build.
// Usage: node scripts/capture.mjs <base-url> <output-dir>
import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'

const [base, out] = process.argv.slice(2)
mkdirSync(`${out}/frames`, { recursive: true })

const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })

for (const id of ['newtonsoft-json', 'serilog', 'polly']) {
  await page.goto(`${base}?city=${id}&spin=0.001`)
  await page.waitForSelector('canvas')
  await page.waitForTimeout(4000)
  await page.screenshot({ path: `${out}/${id}.png` })
}

await page.goto(`${base}?city=newtonsoft-json&spin=4`)
await page.waitForSelector('canvas')
await page.waitForTimeout(4000)
for (let i = 0; i < 90; i++) {
  await page.screenshot({ path: `${out}/frames/${String(i).padStart(3, '0')}.png` })
}
await browser.close()

execFileSync('ffmpeg', [
  '-y', '-framerate', '12', '-i', `${out}/frames/%03d.png`,
  '-vf', 'scale=960:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=bayer:bayer_scale=4',
  `${out}/codetown-demo.gif`,
], { stdio: 'inherit' })
