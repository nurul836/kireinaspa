import { readFileSync } from 'node:fs'
import { loadEnv } from 'vite'

const defaults = JSON.parse(readFileSync(new URL('../deployment.json', import.meta.url), 'utf8'))

export function resolveDeployment(env = {}, command = 'build') {
  const target = env.DEPLOY_TARGET || (env.PAGES_BASE && env.PAGES_BASE !== '/' && env.VITE_HOSTINGER !== 'true' ? 'github-pages' : 'hostinger')
  if (!['hostinger', 'github-pages'].includes(target)) throw new Error('DEPLOY_TARGET must be hostinger or github-pages')
  const base = command === 'serve' ? '/' : env.PAGES_BASE || (target === 'github-pages' ? defaults.base : '/')
  if (!/^\/(?:[\w.-]+\/)*$/.test(base) || base.split('/').some(part => part === '.' || part === '..')) throw new Error('PAGES_BASE must be an absolute path with a trailing slash and no dot segments')
  const canonical = new URL(env.SITE_URL || (target === 'github-pages' ? defaults.url : 'https://symbolic-silver-shark-84.hostingersite.com/'))
  if (!['https:', 'http:'].includes(canonical.protocol)) throw new Error('SITE_URL must use HTTP or HTTPS')
  canonical.pathname = base
  canonical.search = ''
  canonical.hash = ''
  return { target, base, canonical: canonical.href, router: target === 'github-pages' ? 'hash' : 'browser' }
}

export function deploymentForMode(mode = 'production', command = 'build') {
  return resolveDeployment(loadEnv(mode, process.cwd(), ''), command)
}
