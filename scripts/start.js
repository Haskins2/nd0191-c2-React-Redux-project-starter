// `npm start` runs the dev server; `npm start test` (as the rubric words it) runs Jest.
import { spawn } from 'node:child_process';

const args = process.argv.slice(2);
const [cmd, cmdArgs] = args[0] === 'test' ? ['jest', args.slice(1)] : ['vite', args];
const child = spawn(cmd, cmdArgs, { stdio: 'inherit', shell: process.platform === 'win32' });
child.on('exit', (code) => process.exit(code ?? 1));
