import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import asar from '@electron/asar'

const root = fileURLToPath(new URL('..', import.meta.url))
const product = 'MarkText LaTeX'
const programs = path.join(process.env.LOCALAPPDATA || '', 'Programs')
const base = process.env.MARKTEXT_BASE || [
  path.join(programs, 'MarkText-LaTeX', 'app-0.24.0-r2'),
  path.join(programs, 'marktext')
].find(p => fs.existsSync(path.join(p, 'resources', 'app.asar')))

if (!base || process.platform !== 'win32' || process.arch !== 'x64') {
  throw new Error('Set MARKTEXT_BASE to an extracted MarkText 0.24.0 x64 directory on Windows.')
}

const archive = path.join(base, 'resources', 'app.asar')
const meta = JSON.parse(asar.extractFile(archive, 'package.json'))
const version = JSON.parse(fs.readFileSync(path.join(root, 'packages/desktop/package.json'), 'utf8')).version
if (!['marktext', 'marktext-latex'].includes(meta.name) || meta.version !== version || version !== '0.24.0') {
  throw new Error('The runtime must match the 0.24.0 source and native module ABI.')
}
const exe = meta.name === 'marktext' ? 'marktext.exe' : product + '.exe'
if (!process.env.npm_execpath) throw new Error('Use pnpm run build:latex:win')
execFileSync(process.execPath, [process.env.npm_execpath, 'run', 'build:unpack'], {
  cwd: root, stdio: 'inherit', env: { ...process.env, RENDERER_VITE_APP_NAME: product }
})

const dist = path.join(root, 'dist')
fs.mkdirSync(dist, { recursive: true })
const build = fs.mkdtempSync(path.join(dist, 'latex-'))
const target = path.join(build, product)
const app = path.join(build, 'assembled')
fs.mkdirSync(path.join(target, 'resources'), { recursive: true })

// Copy only the runtime and its bundled assets. A portable user's notes and
// preferences can live next to the executable.
for (const item of [
  'locales', 'chrome_100_percent.pak', 'chrome_200_percent.pak', 'd3dcompiler_47.dll',
  'dxcompiler.dll', 'ffmpeg.dll', 'icudtl.dat', 'LICENSE.electron.txt',
  'LICENSES.chromium.html', 'resources.pak', 'snapshot_blob.bin', 'v8_context_snapshot.bin',
  'vk_swiftshader_icd.json', 'vk_swiftshader.dll', 'vulkan-1.dll', 'marktext_wer.dll',
  'resources/static', 'resources/icons', 'resources/md.ico'
]) {
  fs.cpSync(path.join(base, item), path.join(target, item), { recursive: true })
}
fs.copyFileSync(path.join(base, exe), path.join(target, product + '.exe'))
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(target, 'LICENSE-MarkText.txt'))

// Keep the upstream native dependencies, replacing all compiled entry points.
asar.extractAll(archive, app)
const oldOut = path.join(app, 'out')
if (fs.realpathSync(oldOut) !== fs.realpathSync(app) + path.sep + 'out') {
  throw new Error('Unexpected runtime layout')
}
fs.renameSync(oldOut, path.join(build, 'old-out'))
fs.cpSync(path.join(root, 'packages/desktop/out'), oldOut, { recursive: true })
const manifest = { ...meta, name: 'marktext-latex', productName: product, main: './out/main/index.js' }
fs.writeFileSync(path.join(app, 'package.json'), JSON.stringify(manifest, null, 2))
const result = path.join(target, 'resources', 'app.asar')
await asar.createPackageWithOptions(app, result, {
  unpackDir: 'node_modules/{@vscode/ripgrep-win32-x64,ced,font-list,keytar,native-keymap}'
})
for (const entry of asar.listPackage(archive)) {
  const src = asar.statFile(archive, entry.slice(1))
  if (src.unpacked && !src.files && !fs.existsSync(result + '.unpacked' + entry)) {
    throw new Error('Missing native resource ' + entry)
  }
}
console.log('Portable folder:', target)
