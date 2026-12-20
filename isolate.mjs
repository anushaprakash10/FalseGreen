import {mkdtempSync, writeFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';

import {spawnSync} from 'node:child_process';

export function run(source, tests) {
  const dir = mkdtempSync(join(process.cwd(), '.fg-tmp-'));
  try {
    writeFileSync(join(dir, 'checkout.mjs'), source);
    writeFileSync(join(dir, 'check.mjs'), tests);
    const { status, stderr, stdout } = spawnSync(process.execPath, ['check.mjs'], {
      cwd: dir, env: {}, encoding: 'utf8', timeout: 5000
    });
    return { status, stderr, stdout };
  } finally {
    rmSync(dir, { force: true, recursive: true });
  }
}
