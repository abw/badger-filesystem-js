# Files

The `File` object and helper functions simplify the process of working with
files.

## file(path) {#file}

The `file()` function can be used to create a `File` object which represents
a file in your file system.

```js
import { file } from '@abw/badger-filesystem'

const hello = file('hello.txt');
```

If you specify a relative path (i.e. not starting with a leading slash) then
it is assumed to be relative to the current working directory.

You can also provide an absolute path to a file.

```js
const hello = file('/home/abw/project123/hello.txt');
```

This function is a short cut for creating a `File` object, but you can do
that yourself if you prefer.

```js
import { File } from '@abw/badger-filesystem'

const hello = new File('hello.txt');
```

Note that the file does not have to exist at the time you create the
object.  It might be that you want to check if a file exists and write
it if it doesn't (or perhaps delete it if it does).

You can also use the [`file()`](directory-methods#file)
method on a [`Directory`](directories) object to create
a file.

```js
import { dir } from '@abw/badger-filesystem'

const images = dir('web/images');
const logo = images.file('logo.png');
```

## Typescript {#typescript}

The `file()` function and `File` constructor have the same signature.

```ts
file(path: PathSource, options?: PathOptions): File
```

A [`PathSource`](reference#types) is either a string or another path object, so
you can pass an existing `File` or `Directory` wherever a path is expected.

[`PathOptions`](reference#types) describes the options.

| Option | Type | Description |
|-|-|-|
|`codec`|`string`|[Codec](codecs) used to encode and decode the file data|
|`encoding`|`string \| null`|Character encoding, `utf8` by default.  Use `null` for binary data|
|`debug`|`boolean`|Print debugging messages|

If you define options separately from the call then annotate them, so that
mistakes are reported where you make them.

```ts
import { file } from '@abw/badger-filesystem'
import type { PathOptions } from '@abw/badger-filesystem'

const options: PathOptions = { codec: 'json' }
const hello = file('hello.json', options)
```

The type of the data is specified when you [read](file-methods#typescript) the
file, not when you create the object.
