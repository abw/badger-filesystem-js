import { test, expect, beforeEach, afterAll } from 'vitest'
import { bin } from '../../src/index.js'

const testDir = bin(import.meta.url).dir('test-files').dir('empty-dir')
const subDir = testDir.dir('sub-directory')

beforeEach(
  async () => {
    await testDir.destroy()
    await testDir.create()
    await testDir.file('one.txt').write('one')
  }
)

afterAll(
  async () => {
    await testDir.destroy()
  }
)

test(
  'empty() removes files but keeps the directory',
  async () => {
    await testDir.empty()
    expect( await testDir.exists() ).toBe( true )
    expect( await testDir.isEmpty() ).toBe( true )
  }
)

test(
  'empty() with recursive removes sub-directories',
  async () => {
    await subDir.create()
    await subDir.file('two.txt').write('two')
    await testDir.empty({ recursive: true })
    expect( await testDir.exists() ).toBe( true )
    expect( await testDir.isEmpty() ).toBe( true )
  }
)

test(
  'empty() without recursive rejects on a sub-directory',
  async () => {
    await subDir.create()
    await expect( testDir.empty() ).rejects.toThrow()
    expect( await subDir.exists() ).toBe( true )
  }
)

test(
  'rmdir() with empty removes a directory containing files',
  async () => {
    await testDir.rmdir({ empty: true })
    expect( await testDir.exists() ).toBe( false )
  }
)

test(
  'empty() does nothing if the directory does not exist',
  async () => {
    await testDir.destroy()
    await testDir.empty()
    expect( await testDir.exists() ).toBe( false )
  }
)
