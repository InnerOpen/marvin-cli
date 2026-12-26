/**
 * `marvin platform packages` against a mocked SDK client: the right endpoint and flag for each command, and plain errors for a bad file.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { Command } from 'commander'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createPlatformCommand } from '../commands/platform/index.js'
import { clientFactory } from '../shared/clients.js'
import { resetCommandContext, trackCommandContext } from '../shared/command-context.js'
import { captureOutput, type Captured } from './helpers/capture.js'

vi.mock('../shared/clients.js', () => ({
  clientFactory: { createPlatformClient: vi.fn() },
  ClientFactory: class {},
}))

function buildProgram(): Command {
  const program = new Command('marvin')
    .exitOverride()
    .option('--output <format>', 'Output format', 'table')
    .option('--json', 'JSON output', false)
    .option('--yaml', 'YAML output', false)
    .option('--csv', 'CSV output', false)
  trackCommandContext(program)
  program.addCommand(createPlatformCommand())
  return program
}

const run = (...args: string[]) => buildProgram().parseAsync(['node', 'marvin', ...args])

const RESULT = {
  package: 'pattern-studio', name: 'Pattern Studio', created: 0, existing: 0, blocked: 0, updated: 1, current: 5, edited: 0,
  items: [{ slug: 'fabric', kind: 'record_type', name: 'Fabric', status: 'updated', detail: 'now takes image/avif files' }],
}

describe('marvin platform packages', () => {
  let io: Captured
  let request: ReturnType<typeof vi.fn>
  let dir: string
  let file: string

  beforeEach(() => {
    resetCommandContext()
    io = captureOutput()
    request = vi.fn().mockResolvedValue(RESULT)
    vi.mocked(clientFactory.createPlatformClient).mockResolvedValue({ request } as any)
    dir = mkdtempSync(join(tmpdir(), 'marvin-packages-'))
    file = join(dir, 'pkg.json')
    writeFileSync(file, JSON.stringify({ format: 1, slug: 'pattern-studio', name: 'Pattern Studio', version: '10', blueprints: [] }))
  })

  afterEach(() => {
    vi.restoreAllMocks()
    rmSync(dir, { recursive: true, force: true })
  })

  it('update sends the file to the update endpoint and says what changed', async () => {
    await run('platform', 'packages', 'update', file)
    expect(request).toHaveBeenCalledWith('POST', '/api/groups/packages/update', { body: expect.objectContaining({ version: '10' }), params: { replace_edits: false } })
    expect(io.out()).toContain('Updated: Pattern Studio (pattern-studio)')
    expect(io.out()).toContain('now takes image/avif files')
  })

  it('update --dry-run uses the preview endpoint and says it would', async () => {
    await run('platform', 'packages', 'update', file, '--dry-run')
    expect(request).toHaveBeenCalledWith('POST', '/api/groups/packages/update/preview', expect.objectContaining({ params: { replace_edits: false } }))
    expect(io.out()).toContain('Would update:')
  })

  it('--replace-edits is passed on', async () => {
    await run('platform', 'packages', 'update', file, '--replace-edits')
    expect(request).toHaveBeenCalledWith('POST', '/api/groups/packages/update', expect.objectContaining({ params: { replace_edits: true } }))
  })

  it('preview asks what installing would do', async () => {
    await run('platform', 'packages', 'preview', file)
    expect(request).toHaveBeenCalledWith('POST', '/api/groups/packages/preview', { body: expect.objectContaining({ slug: 'pattern-studio' }) })
    expect(io.out()).toContain('Would install:')
  })

  it('--json gives the server result as it is', async () => {
    await run('--json', 'platform', 'packages', 'update', file)
    expect(JSON.parse(io.out())).toMatchObject({ package: 'pattern-studio', updated: 1 })
  })

  it('a file that is missing or not JSON stops before any request, with a plain message and exit code 1', async () => {
    const bad = join(dir, 'bad.json')
    writeFileSync(bad, 'not json')
    process.exitCode = 0
    await run('platform', 'packages', 'update', bad)
    expect(process.exitCode).toBe(1)
    expect(io.err() + io.out()).toMatch(/is not a package file/)
    process.exitCode = 0
    await run('platform', 'packages', 'update', join(dir, 'nope.json'))
    expect(process.exitCode).toBe(1)
    expect(io.err() + io.out()).toMatch(/Could not read/)
    expect(request).not.toHaveBeenCalled()
    process.exitCode = 0
  })
})
