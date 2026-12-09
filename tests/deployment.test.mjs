import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveDeployment } from '../scripts/deployment.mjs'

test('plain npm run build targets Hostinger root and clean routes', () => {
  assert.deepEqual(resolveDeployment(), { target:'hostinger', base:'/', canonical:'https://symbolic-silver-shark-84.hostingersite.com/', router:'browser' })
})
test('GitHub Pages retains its repository prefix and hash routing', () => {
  assert.deepEqual(resolveDeployment({DEPLOY_TARGET:'github-pages'}), { target:'github-pages', base:'/kireinaspa/', canonical:'https://nurul836.github.io/kireinaspa/', router:'hash' })
})
test('workflow base and URL overrides agree in both outputs', () => {
  const config=resolveDeployment({DEPLOY_TARGET:'github-pages',PAGES_BASE:'/another-repo/',SITE_URL:'https://example.github.io'})
  assert.equal(config.canonical,'https://example.github.io/another-repo/')
  assert.equal(config.base,'/another-repo/')
})
test('GitHub Pages custom domains keep hash routing', () => {
  const config=resolveDeployment({DEPLOY_TARGET:'github-pages',PAGES_BASE:'/',SITE_URL:'https://example.com'})
  assert.equal(config.base,'/')
  assert.equal(config.router,'hash')
})
test('legacy explicit repository prefix remains supported', () => {
  assert.equal(resolveDeployment({PAGES_BASE:'/kireinaspa/'}).router,'hash')
  assert.equal(resolveDeployment({VITE_HOSTINGER:'true',PAGES_BASE:'/'}).router,'browser')
})
test('invalid targets and asset prefixes fail before deployment', () => {
  assert.throws(()=>resolveDeployment({DEPLOY_TARGET:'typo'}))
  for(const base of ['kireinaspa','/kireinaspa','https://example.com/','/../'])assert.throws(()=>resolveDeployment({PAGES_BASE:base}))
})
