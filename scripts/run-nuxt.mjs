import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// jiti caches the compiled nuxt.config in the OS temp directory. On Windows
// that cache can fail with EPERM (locked/read-only files, restrictive temp
// folders, or the parent/child Nuxt processes racing to write the same file).
// The config is tiny, so compiling it without the on-disk cache is cheap and
// makes every Nuxt command reliable. An explicit JITI_CACHE still wins.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const nuxtCli = path.join(root, 'node_modules', 'nuxi', 'bin', 'nuxi.mjs')

const child = spawn(process.execPath, [nuxtCli, ...process.argv.slice(2)], {
  cwd: root,
  env: {
    ...process.env,
    JITI_CACHE: process.env.JITI_CACHE ?? 'false',
  },
  stdio: 'inherit',
})

child.on('error', (error) => {
  console.error(error)
  process.exit(1)
})

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
    return
  }

  process.exit(code ?? 1)
})
