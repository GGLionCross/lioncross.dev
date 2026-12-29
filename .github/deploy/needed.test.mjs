import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'
import assert from 'node:assert/strict'

// Contract of needed.sh, run against a real throwaway git repo: a wrong
// "false" leaves production on old code with a green run.
const SCRIPT = path.join(import.meta.dirname, 'needed.sh')

const SKIPPED = [
  'README.md',
  '.gitignore',
  '.vscode/é.json',
]
const DEPLOYED = [
  'src/app/page.tsx',
  'CNAME',
  'package-lock.json',
  'public/a.svg',
  'next.config.ts',
  '.github/workflows/deploy.yml',
  'docs/README.md',
  'some-new-file',
]

let repo = ''

const git = (...args) =>
  execFileSync(
    'git',
    ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...args],
    { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
  ).trim()

const commit = (...files) => {
  for (const file of files) {
    mkdirSync(path.dirname(path.join(repo, file)), { recursive: true })
    writeFileSync(path.join(repo, file), `${file} ${Math.random()}\n`)
  }
  git('add', '-A', '-f')
  git('commit', '-q', '--allow-empty', '-m', 'c')
  return git('rev-parse', 'HEAD')
}

const needed = (live, next) =>
  execFileSync(SCRIPT, [live, next], {
    cwd: repo,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim()

beforeEach(() => {
  repo = mkdtempSync(path.join(tmpdir(), 'deploy-needed-'))
  git('init', '-q', '-b', 'main')
})
afterEach(() => rmSync(repo, { recursive: true, force: true }))

describe('needed.sh', () => {
  it('skips when only files production never uses changed', () => {
    const live = commit('src/app/page.tsx')
    assert.equal(needed(live, commit(...SKIPPED)), 'deploy=false')
  })

  for (const file of DEPLOYED) {
    it(`deploys when ${file} changed beside a skipped file`, () => {
      const live = commit(SKIPPED[0])
      assert.equal(needed(live, commit(SKIPPED[0], file)), 'deploy=true')
    })
  }

  it('deploys a change whose own deploy failed when a skipped-only push follows', () => {
    const live = commit('src/app/page.tsx')
    commit('src/app/page.tsx')
    assert.equal(needed(live, commit(SKIPPED[0])), 'deploy=true')
  })

  it('deploys when a production file is moved into a skipped folder', () => {
    const live = commit('src/app/page.tsx')
    mkdirSync(path.dirname(path.join(repo, '.vscode/page.tsx')), { recursive: true })
    renameSync(path.join(repo, 'src/app/page.tsx'), path.join(repo, '.vscode/page.tsx'))
    assert.equal(needed(live, commit()), 'deploy=true')
  })

  it("deploys when the live commit is unknown or not in the new commit's history", () => {
    const next = commit(SKIPPED[0])
    assert.equal(needed('', next), 'deploy=true')
    assert.equal(needed('0'.repeat(40), next), 'deploy=true')
    git('checkout', '-q', '--orphan', 'other')
    assert.equal(needed(commit(SKIPPED[0]), next), 'deploy=true')
  })
})
