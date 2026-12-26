import dts from 'vite-plugin-dts'
import { defineConfig } from 'vite'
import { writeCjsDeclarations } from './build/cjsDeclarations.js'

export default defineConfig({
  plugins: [
    dts({
      include: ['src'],
      entryRoot: 'src',
      afterBuild: writeCjsDeclarations,
    })
  ],
  build: {
    sourcemap: true,
    lib: {
      entry: 'src/index.ts',
      name: '@abw/badger-filesystem',
      fileName: 'badger-filesystem',
      formats: [ 'es', 'cjs']
    },
    rollupOptions: {
      // dependencies must not be bundled, otherwise we get our own private copy
      // of the codec registry and can't see codecs that the application adds
      external: [
        "@abw/badger-codecs",
        "@abw/badger-utils",
        "node:fs",
        "node:buffer",
        "node:path",
        "node:process",
        "node:fs/promises",
      ],
    }
  },
  test: {
    include: ['test/**/*.[jt]s'],
    exclude: ['test/**/test-files/**', 'test/library/*.[jt]s'],
    reporters: ['html'],
    fileParallelism: false,
    outputFile: './tmp/test/index.html',
    coverage: {
      provider: 'v8',
      include: ['src/**/*.[tj]s'],
      reportsDirectory: './tmp/coverage'
    },
  },
})
