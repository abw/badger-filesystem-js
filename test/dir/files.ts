import { test, expect } from 'vitest'
import { bin, File } from '../../src/index.js'

const thisDir = bin(import.meta.url)
const testDir = thisDir.dir('test-files/bar')

test(
  'read files',
  async () => {
    const files = await testDir.files()
    expect( files[0].base() ).toBe( 'badger.txt' )
    expect( await files[0].isFile() ).toBe( true )
    expect( files[1].base() ).toBe( 'wibble.txt' )
    expect( await files[1].isFile() ).toBe( true )
  }
)

test(
  'files are File objects',
  async () => {
    const files = await testDir.files()
    // read() is a File method, which only type checks if files() returns File[]
    expect( files[0] ).toBeInstanceOf( File )
    expect( typeof await files[0].read() ).toBe( 'string' )
  }
)
