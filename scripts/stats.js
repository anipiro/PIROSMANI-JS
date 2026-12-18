// Prints how many paintings there are: npm run stats
import { readFile } from 'node:fs/promises';
import chalk from 'chalk';
import { countBySubject, parsePaintings } from '../js/lib/index.js';

try {
  const text = await readFile('data/paintings.json', 'utf8');
  const paintings = parsePaintings(JSON.parse(text));

  console.log(chalk.yellow('PIROSMANI gallery'));

  for (const [subject, count] of countBySubject(paintings)) {
    console.log(chalk.cyan(subject), chalk.green('■'.repeat(count)), count);
  }
  console.log('Total:', paintings.length);
} catch (error) {
  console.error(chalk.red(error.message));
  process.exitCode = 1;
}
