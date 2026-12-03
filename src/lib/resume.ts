import { existsSync } from 'node:fs';
import { join } from 'node:path';

const basename = 'thiago-fernandes-cv.pdf';
export const resumeDownload = existsSync(join(process.cwd(), 'public', 'resume', basename))
  ? `/resume/${basename}`
  : undefined;
