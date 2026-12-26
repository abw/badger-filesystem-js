import { test, expect } from 'vitest'
import { addCodec, codecConfig } from '@abw/badger-codecs'
// import the built library rather than the source, to check that it shares
// the codec registry with the application instead of bundling its own copy
import { bin } from '@abw/badger-filesystem'

const testDir = bin(import.meta.url).parent().parent().dir('tmp/build-test')

test(
  'a codec added with addCodec() can be used',
  async () => {
    addCodec(
      'shout',
      data => String(data).toUpperCase(),
      text => text.toLowerCase()
    )
    await testDir.mustExist({ create: true })
    const file = testDir.file('hello.txt', { codec: 'shout' })
    await file.write('hello')
    expect( await file.read({ codec: undefined }) ).toBe('HELLO')
    expect( await file.read() ).toBe('hello')
  }
)

test(
  'global configuration set with codecConfig() is used',
  async () => {
    codecConfig('json', { space: 4 })
    await testDir.mustExist({ create: true })
    const file = testDir.file('data.json')
    await file.write({ a: 1 }, { codec: 'json' })
    expect( await file.read() ).toBe('{\n    "a": 1\n}')
  }
)
