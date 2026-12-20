import {accessSync,constants,statSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';

export function selectCase(value) {
  switch (value) {
    case 'delivery': return 'delivery';
    case 'returns': return 'returns';
    case 'promotion': return 'promotion';
    case undefined: return 'all';
    default: throw new RangeError('Choose delivery, promotion or returns');
  }
}

export function tirionPath() {
  const paths = [
    join(homedir(),'.local','bin','tirion'),
    '/usr/local/bin/tirion',
    '/opt/homebrew/bin/tirion'
  ];
  for (const path of paths) {
    try {
      accessSync(path,constants.X_OK);
      if (statSync(path).isFile()) return path;
    } catch (error) {
      if (!['ENOENT','EACCES'].includes(error.code)) throw error;
    }
  }
  throw new Error('Tirion executable not found');
}
