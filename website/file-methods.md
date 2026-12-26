# File Methods

## read(options) {#read}

Asynchronous method to read the file contents.

::: code-group
```js [JavaScript]
import { file } from '@abw/badger-filesystem'

const text = await file('hello.txt').read();
```
```ts [TypeScript]
import { file } from '@abw/badger-filesystem'

const text = await file('hello.txt').read<string>();

// binary data
const image = await file('logo.png').read<Buffer>({ encoding: null });
```
:::

If a [`codec`](codecs) was specified as an option when the file
object was created, or if one is specified in the options passed to this
method then the contents will be decoded using the appropriate codec.

::: code-group
```js [JavaScript]
import { file } from '@abw/badger-filesystem'

// either...
const data = await file('hello.json', { codec: 'json' }).read();

// ...or
const data = await file('hello.json').read({ codec: 'json' });
```
```ts [TypeScript]
import { file } from '@abw/badger-filesystem'

interface Greeting {
  message: string
}

// either...
const data = await file('hello.json', { codec: 'json' }).read<Greeting>();

// ...or
const data2 = await file('hello.json').read<Greeting>({ codec: 'json' });
```
:::

## write(data, options) {#write}

Asynchronous method to write the file contents.

```js
import { file } from '@abw/badger-filesystem'

await file('hello.txt').write('Hello World!');
```

If a [`codec`](codecs) was specified as an option when the file
object was created, or if one is specified in the options passed to this
method then the contents will be encoded using the appropriate codec.

::: code-group
```js [JavaScript]
import { file } from '@abw/badger-filesystem'

// either...
await file('hello.json', { codec: 'json' }).write({ message: 'Hello World!' });

// ...or
await file('hello.json').write({ message: 'Hello World!' }, { codec: 'json' });
```
```ts [TypeScript]
import { file } from '@abw/badger-filesystem'

interface Greeting {
  message: string
}

const greeting: Greeting = { message: 'Hello World!' };

// either...
await file('hello.json', { codec: 'json' }).write(greeting);

// ...or
await file('hello.json').write(greeting, { codec: 'json' });
```
:::

## delete(options) {#delete}

Asynchronous method to delete the file.

## directory() {#directory}

Method to return an object for the directory in which the file is located.

```js
import { file } from '@abw/badger-filesystem'

const f = file('hello.txt')
const d = f.directory()
```

## dir() {#dir}

An alias for the [`directory()`](#directory) method.

## copyTo(destination, options) {#copyTo}

Asynchronous method to copy the file to a new location.  The `destination`
can be a file object or filesystem path.  If it is a relative path then it
will be resolved relative to the current directory of the file.

The `mkdir` option can be set to have the parent directory created if it
doesn't already exist.  The `recursive` option will also tell it to create
any intermediate directories. The `create` option is a short-hand for setting
both.  If the directory already exists then you don't need to pass any options.

The newly created destination file object is returned.

```js
import { file } from '@abw/badger-filesystem'

const f = file('hello.txt')
const n = await f.copyTo('/some/other/place', { create: true })
```

In this example the `/some` and `/some/other` directories would be created
if they don't already exist.

## copyFrom(source, options) {#copyFrom}

Asynchronous method to copy the file from another file location.
The `source` can be a file object or filesystem path.  If it is a relative
path then it will be resolved relative to the current directory of the file.

The `mkdir` option can be set to have the parent directory created if it
doesn't already exist.  The `recursive` option will also tell it to create
any intermediate directories. The `create` option is a short-hand for setting
both.  If the directory already exists then you don't need to pass any options.

The file object is returned.

```js
import { file } from '@abw/badger-filesystem'

const f = await file('hello.txt').copyFrom('/some/other/place')
```

## moveTo(destination, options) {#moveTo}

Asynchronous method to move the file to a new location.  The `destination`
can be a file object or filesystem path.  If it is a relative path then it
will be resolved relative to the current directory of the file.

The `mkdir` option can be set to have the parent directory created if it
doesn't already exist.  The `recursive` option will also tell it to create
any intermediate directories. The `create` option is a short-hand for setting
both.  If the directory already exists then you don't need to pass any options.

The original file object is returned.  Note that it still refers to the old
path.

```js
import { file } from '@abw/badger-filesystem'

const f = file('hello.txt')
const n = await f.moveTo('/some/other/place', { create: true })
```

In this example the `/some` and `/some/other` directories would be created
if they don't already exist.

## moveFrom(source, options) {#moveFrom}

Asynchronous method to move the file from another file location.
The `source` can be a file object or filesystem path.  If it is a relative
path then it will be resolved relative to the current directory of the file.

The `mkdir` option can be set to have the parent directory created if it
doesn't already exist.  The `recursive` option will also tell it to create
any intermediate directories. The `create` option is a short-hand for setting
both.  If the directory already exists then you don't need to pass any options.

The file object is returned.

```js
import { file } from '@abw/badger-filesystem'

const f = await file('hello.txt').moveFrom('/some/other/place')
```

## Typescript {#typescript}

### Reading Data

`read()` is a generic method.

```ts
read<T = unknown>(options?: PathOptions): Promise<T>
```

If you don't specify a type then you get `unknown`, and TypeScript won't let
you use the value until you've checked what it is.

```ts
const data = await file('hello.json', { codec: 'json' }).read()
console.log(data.message)   // error: 'data' is of type 'unknown'
```

::: warning
The type parameter is an assertion, not a check.  Nothing verifies that the
file contains what you say it does.  If you don't trust the contents then read
it as `unknown` and validate it.

```ts
interface Greeting {
  message: string
}

const isGreeting = (data: unknown): data is Greeting =>
  typeof (data as Greeting | null)?.message === 'string'

const data = await file('hello.json', { codec: 'json' }).read()

if (isGreeting(data)) {
  console.log(data.message)   // data is a Greeting
}
```
:::

### Writing Data

`write()` accepts `unknown` data, so it won't complain about anything you pass
to it.  Use `satisfies`, or a typed variable, to check the data.

```ts
await file('hello.json', { codec: 'json' })
  .write({ message: 'Hello World!' } satisfies Greeting)
```

Without a `codec` the data should be a string (or a `Buffer` for binary data).
TypeScript doesn't check this for you.

### Options

| Method | Options type | Returns |
|-|-|-|
|`read(options)`|`PathOptions`|`Promise<T>`|
|`write(data, options)`|`PathOptions`|`Promise<File>`|
|`delete(options)`|`DeleteOptions`|`Promise<File>`|
|`copyTo()`, `copyFrom()`|`CreateOptions`|`Promise<File>`|
|`moveTo()`, `moveFrom()`|`CreateOptions`|`Promise<File>`|

The `destination` and `source` arguments are a
[`PathSource`](reference#types).
