/** Builds the whole game into a single file: dist/dead-freight.html */
import { spawnSync } from 'node:child_process'
import { copyFileSync, rmSync } from 'node:fs'

const run = spawnSync('npx', ['quasar', 'build'], { stdio: 'inherit', shell: true, env: { ...process.env, SINGLE_FILE: '1' } })
if (run.status) process.exit(run.status)
copyFileSync('dist/single/index.html', 'dist/dead-freight.html')
rmSync('dist/single', { recursive: true })
console.log('Ready: dist/dead-freight.html')
