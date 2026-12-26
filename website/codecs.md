# Data Codecs

Codecs are used to encode and decode data to and from serialised text.
They are imported from the [@abw/badger-codecs](https://github.com/abw/badger-codecs-js)
module.

There are two codecs commonly used for `json` and `yaml` files.

## Read Data Files

Suppose that you have a `badger.yaml` file that you want to read.

```yaml
name:   Brian
animal: Badger
```

All you have to do is add the `{ codec: 'yaml' }`
option to the `file()` function.  The `read()`
method will then automatically decode the YAML text.

::: code-group
```js [JavaScript]
import { file } from '@abw/badger-filesystem'

file('badger.yaml', { codec: 'yaml' })
  .read()
  .then(
    data => console.log(data.name, 'is a', data.animal)
  )
```
```ts [TypeScript]
import { file } from '@abw/badger-filesystem'

interface Animal {
  name: string
  animal: string
}

file('badger.yaml', { codec: 'yaml' })
  .read<Animal>()
  .then(
    data => console.log(data.name, 'is a', data.animal)
  )
```
:::

This prints the string "Brian is a Badger" to the console.

You can also do the same thing using the `file()` method on a directory
object.

::: code-group
```js [JavaScript]
import { dir } from '@abw/badger-filesystem'

dir('data')
  .file('badger.yaml', { codec: 'yaml' })
  .read()
  .then(
    data => console.log(data.name, 'is a', data.animal)
  )
```
```ts [TypeScript]
import { dir } from '@abw/badger-filesystem'

dir('data')
  .file('badger.yaml', { codec: 'yaml' })
  .read<Animal>()
  .then(
    data => console.log(data.name, 'is a', data.animal)
  )
```
:::

You can also pass the `codec` option to the `read()` method.

::: code-group
```js [JavaScript]
file('badger.yaml')
  .read({ codec: 'yaml' })
  .then(
    data => console.log(data.name, 'is a', data.animal)
  )
```
```ts [TypeScript]
file('badger.yaml')
  .read<Animal>({ codec: 'yaml' })
  .then(
    data => console.log(data.name, 'is a', data.animal)
  )
```
:::

## Write Data Files

The `codec` option also works when writing data.

::: code-group
```js [JavaScript]
import { file } from '@abw/badger-filesystem'

file('giraffe.yaml', { codec: 'yaml' })
  .write({
    name:   "Gerald",
    animal: "Giraffe",
  })
```
```ts [TypeScript]
import { file } from '@abw/badger-filesystem'

file('giraffe.yaml', { codec: 'yaml' })
  .write({
    name:   "Gerald",
    animal: "Giraffe",
  } satisfies Animal)
```
:::

You should now have a `giraffe.yaml` file containing the following:

```yaml
name: Gerald
animal: Giraffe
```

You can also pass the `codec` option to the `write()` method.

```js
file('giraffe.yaml')
  .write(
    {
      name:   "Gerald",
      animal: "Giraffe",
    },
    { codec: 'yaml' }
  )
```

## Directory Codec

You can specify the `codec` option for a directory.  Any files created by
that directory object will automatically use that codec.

::: code-group
```js [JavaScript]
import { dir } from '@abw/badger-filesystem'

dir('data', { codec: 'yaml' })
  .file('badger.yaml')
  .read()
  .then(
    data => console.log(data.name, 'is a', data.animal)
  )
```
```ts [TypeScript]
import { dir } from '@abw/badger-filesystem'

dir('data', { codec: 'yaml' })
  .file('badger.yaml')
  .read<Animal>()
  .then(
    data => console.log(data.name, 'is a', data.animal)
  )
```
:::

## Auto Codec

If you specify the `codec` as `auto` on either a file or directory then it
will determine the codec from the file extension.  The extension must be
`json` or `jsn` for JSON files, and `yaml` or `yml` for YAML files.  The
extension can be in any case, e.g `yml`, `YML`, `yaml`, `YAML`, `Yaml`, etc.,
are all recognised as YAML files.

::: code-group
```js [JavaScript]
const data   = dir('data', { codec: 'auto' });
const badger = await data.file('badger.yaml').read(); // uses yaml codec
const ferret = await data.file('ferret.json').read(); // uses json codec
```
```ts [TypeScript]
const data   = dir('data', { codec: 'auto' });
const badger = await data.file('badger.yaml').read<Animal>(); // uses yaml codec
const ferret = await data.file('ferret.json').read<Animal>(); // uses json codec
```
:::

## Typescript {#typescript}

The examples above use this type to describe the data.

```ts
interface Animal {
  name: string
  animal: string
}
```

A codec only converts between text and data.  It doesn't know about your
types, so the type parameter passed to `read()` is an assertion rather than a
check.  See [reading data](file-methods#typescript) for how to validate it.

This also applies to the values themselves.  For example, JSON has no date
type, so a `Date` that you write to a JSON file will be read back as a string.
Your type should describe what is read from the file.

The `codec` option is typed as a `string`, so TypeScript won't catch a
misspelled codec name.
