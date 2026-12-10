// Node.js script (lecture 7): prints a coloured report about the gallery data.
// Run it with: npm run stats
import { readFile } from 'node:fs/promises';
import chalk from 'chalk';
import { countBySubject, parsePaintings } from '../js/lib/index.js';

const dataUrl = new URL('../data/paintings.json', import.meta.url);

try {
  const json = JSON.parse(await readFile(dataUrl, 'utf8'));
  const paintings = parsePaintings(json);

  console.log(chalk.bold.yellow('\nPIROSMANI gallery data\n'));

  for (const [subject, count = 0] of countBySubject(paintings)) {
    const bar = '■'.repeat(count);
    console.log(
      `${chalk.cyan(subject.padEnd(10))} ${chalk.green(bar)} ${count}`
    );
  }

  const dated = paintings.filter((p) => /\d{4}/.test(p.details));
  console.log(
    `\n${chalk.bold(paintings.length)} paintings, ${chalk.bold(dated.length)} with a known year.\n`
  );
} catch (error) {
  console.error(chalk.red(`Could not read the data: ${error.message}`));
  process.exitCode = 1;
}
