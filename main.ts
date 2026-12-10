import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Please don't interrupt your busy week to water me. My soil has been dry since Tuesday; I'm calling it our anniversary.";
const characterCount = [...line].length;
if (!line.trim() || /[\r\n]/.test(line) || characterCount < 1 || characterCount > 200) {
  throw new Error('Entry must be one non-blank line of 1-200 characters.');
}
const outputDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
