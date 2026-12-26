import { writeFile } from 'node:fs/promises'

/**
 * TypeScript needs `.d.cts` declarations for consumers that `require()` the
 * package.  This writes a CommonJS copy of each emitted `.d.ts` file, with the
 * relative imports pointing at the other CommonJS copies.
 */
export async function writeCjsDeclarations(emittedFiles) {
  await Promise.all(
    [...emittedFiles]
      .filter( ([path]) => path.endsWith('.d.ts') )
      .map( ([path, content]) => writeFile(
        path.replace(/\.d\.ts$/, '.d.cts'),
        content
          .replace(/(['"])(\.{1,2}\/[^'"]+)\.js\1/g, '$1$2.cjs$1')
          .replace(/^\/\/# sourceMappingURL=.*$/m, '')
      ))
  )
}
