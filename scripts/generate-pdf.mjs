import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)));
const inputPath = resolve(projectRoot, 'resume_print.html');
const outputPath = resolve(projectRoot, 'ResumeTroyPowell.pdf');

const browser = await chromium.launch();
const page = await browser.newPage();

try {
  await page.goto(`file://${inputPath}`, { waitUntil: 'networkidle' });
  await page.pdf({
    path: outputPath,
    format: 'Letter',
    printBackground: true,
    margin: {
      top: '0.25in',
      right: '0.25in',
      bottom: '0.25in',
      left: '0.25in'
    }
  });
  console.log(`Generated ${outputPath}`);
} finally {
  await browser.close();
}
