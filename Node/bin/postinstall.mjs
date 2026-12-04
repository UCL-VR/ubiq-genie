// Plain JavaScript, so that installing the package needs no TypeScript
// loader. ts-node is a devDependency and is absent from consumer installs.
import { mkdir } from 'fs/promises';
import path from 'path';

// Create the certs directory if it doesn't exist
const certsDir = path.join(process.cwd(), 'certs');

mkdir(certsDir, { recursive: true }).catch((err) => {
  console.error('Postinstall script failed:', err);
  process.exit(1);
});
