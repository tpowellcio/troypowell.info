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
  await page.emulateMedia({ media: 'screen' });
  await page.setViewportSize({ width: 816, height: 1056 });
  await page.addStyleTag({
    content: `
      body { background: #fff !important; }
      .page { margin: 0 auto !important; box-shadow: none !important; }
      .print-contact-reveal { display: none !important; }
      .print-contact-value { display: inline !important; }
    `
  });
  await page.pdf({
    path: outputPath,
    format: 'Letter',
    printBackground: true,
    scale: 1,
    margin: {
      top: '0',
      right: '0',
      bottom: '0',
      left: '0'
    }
  });
  console.log(`Generated ${outputPath}`);
} finally {
  await browser.close();
}
