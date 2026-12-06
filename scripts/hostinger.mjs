import { mkdir, copyFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'

const env = {...process.env,PAGES_BASE:'/',SITE_URL:'https://www.kireinaspa.co.nz/',VITE_HOSTINGER:'true'}
const build = spawnSync(process.execPath,[process.env.npm_execpath,'run','build'],{stdio:'inherit',env})
if (build.error) throw build.error
if (build.status !== 0) process.exit(build.status ?? 1)
await mkdir('dist/api',{recursive:true})
await copyFile('deploy/hostinger/contact.php','dist/api/contact.php')
console.log('Hostinger package is in dist. Configure the private contact settings before enabling public traffic.')
