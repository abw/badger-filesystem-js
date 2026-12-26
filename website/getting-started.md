# Getting Started

## Installation

Use your favourite package manager to install the module
from `@abw/badger-filesystem`.

::: code-group
```shell [npm]
npm add @abw/badger-filesystem
```
```shell [pnpm]
pnpm add @abw/badger-filesystem
```
```shell [yarn]
yarn add @abw/badger-filesystem
```
:::

## Basic Use

Import the `file()` and/or `dir()` functions using ESM syntax.

```js
import { file, dir } from '@abw/badger-filesystem'
```

Or via `require()` if you're still using Common JS format.

```js
const { file, dir } = require('@abw/badger-filesystem')
```

Create a [`Directory`](directories) object using the [`dir()`](directories#dir)
function.

```js
const config = dir('config')
```

Create a [`File`](files) object using the [`file()`](files#file) function.

::: code-group
```js [JavaScript]
const hello = file('config/hello.txt')
// write to the file
await hello.write('Hello World!')
// read from the file
const message = await hello.read()
```
```ts [TypeScript]
const hello = file('config/hello.txt')
// write to the file
await hello.write('Hello World!')
// read from the file
const message = await hello.read<string>()
```
:::

## Typescript {#typescript}

The module is written in TypeScript and the type declarations are included in
the package.  There's no separate `@types` package to install for it.

The Node.js types that the declarations refer to are installed along with it,
so all you need is TypeScript itself.

::: code-group
```shell [npm]
npm add -D typescript
```
```shell [pnpm]
pnpm add -D typescript
```
```shell [yarn]
yarn add -D typescript
```
:::

Declarations are provided for both ESM `import` and CommonJS `require()`.  For
example, with this `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "strict": true
  }
}
```

The functions, classes and [types](reference#types) are all exported from the
package root.  Use `import type` for the things that are only types.

```ts
import { file, dir } from '@abw/badger-filesystem'
import type { PathOptions, PathSource } from '@abw/badger-filesystem'
```

You don't usually need to annotate the objects that you create, as their types
are inferred.  `file()` returns a `File` and `dir()` returns a `Directory`.

::: tip
`File` is also the name of a global type in Node.js and browsers.  If you want
to use it as a type annotation then remember to import it, otherwise you'll get
the global one.

```ts
import type { File } from '@abw/badger-filesystem'
```
:::

## Do the Happy Badger Dance

You are now all set to do the Happy Badger Dance

<img src="/images/happy_badger_dance.gif" width="100%"/>
