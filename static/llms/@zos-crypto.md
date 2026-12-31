> **[Context]** Runtime: Device (`@zos/crypto`) | App Kind: Mini Program / Watchface | Min API_LEVEL: 3.0 | Permission: None | Anti-Hallucination: Import from `@zos/crypto`; do NOT use legacy `hmUI`/`hmSensor`/`hmApp`/`hmFS` globals.

# @zos/crypto

Cryptography

## Constants

| Constant | Description | API_LEVEL |
|----------|-------------|-----------|
| `alg` | Supported encryption, signature, digest, and checksum algorithms | — |
| `ecp_dp` | ECDSA elliptic curve parameters | — |

## AES-CBC

### Import

```js
import { alg, createCrypto } from '@zos/crypto'
```

## createCrypto

Create an AES-CBC symmetric encryption instance. Plaintext length must be a multiple of 16 bytes.

| algorithmId   | Description                  | API_LEVEL |
| ------------- | ---------------------------- | --------- |
| `alg.AES_CBC` | AES-CBC symmetric encryption | `3.0`     |

### Type

```ts
function createCrypto(algorithmId: typeof alg.AES_CBC, option: AESOptions): AESCrypto | undefined
```

### Parameters

#### AESData

| Type                                                   | Description     |
| ------------------------------------------------------ | --------------- |
| `number[]\|ArrayBuffer\|Uint8Array` | Data to process |

#### AESOptions

| Property       | Type                             | Required | DefaultValue | Description                                                  |
| -------------- | -------------------------------- | -------- | ------------ | ------------------------------------------------------------ |
| key_bit_length | `number`              | Y        | -            | Key length in bits; AES-CBC uses 128                         |
| key_encrypt    | `boolean\|number` | N        | -            | Whether the key is encrypted again by the hardware key       |
| private_key    | `AESData`             | N        | -            | Existing private key; use it instead of generating a new key |

## AESCrypto

AES-CBC symmetric encryption instance.

### Methods

#### createChiper

Create or return the AES private key; returns `undefined` on failure

```ts
createChiper(): AESKeyResult | undefined
```

##### AESKeyResult

| Property           | Type                     | Description        |
| ------------------ | ------------------------ | ------------------ |
| private_key_length | `number`      | Private key length |
| private_key        | `ArrayBuffer` | Private key data   |

#### encrypt

Encrypt data whose length is a multiple of 16 bytes

```ts
encrypt(data: createCrypto.AESData): AESCipherResult | undefined
```

##### AESCipherResult

| Property | Type                     | Description    |
| -------- | ------------------------ | -------------- |
| data     | `ArrayBuffer` | Encrypted data |
| length   | `number`      | Data length    |

#### decrypt

Decrypt AES-CBC data

```ts
decrypt(data: createCrypto.AESData): AESCipherResult | undefined
```

##### AESCipherResult

| Property | Type                     | Description    |
| -------- | ------------------------ | -------------- |
| data     | `ArrayBuffer` | Decrypted data |
| length   | `number`      | Data length    |

### Example

```js
import { alg, createCrypto } from '@zos/crypto'

const plainData = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16])

const aes = createCrypto(alg.AES_CBC, {
  key_bit_length: 128,
  key_encrypt: 1,
})
if (!aes) throw new Error('Failed to create AES-CBC instance')

const keyInfo = aes.createChiper()
if (!keyInfo) throw new Error('Failed to create AES key')

const encrypted = aes.encrypt(plainData)
if (!encrypted) throw new Error('Failed to encrypt data')

const decrypted = aes.decrypt(encrypted.data)
if (!decrypted) throw new Error('Failed to decrypt data')
console.log(new Uint8Array(decrypted.data))

// Create another AES-CBC instance with an existing private key
const existingKey = new Uint8Array(keyInfo.private_key)
const aesWithExistingKey = createCrypto(alg.AES_CBC, {
  key_bit_length: 128,
  private_key: existingKey,
  key_encrypt: 1,
})
if (!aesWithExistingKey) throw new Error('Failed to reuse AES key')

const encryptedAgain = aesWithExistingKey.encrypt(plainData)
const decryptedAgain = encryptedAgain ? aesWithExistingKey.decrypt(encryptedAgain.data) : undefined
```

---

## CRC Checksums

### Import

```js
import { alg, createCrypto } from '@zos/crypto'
```

## createCrypto

Create a CRC checksum instance. The result uses little-endian byte order.

| algorithmId | Description    | API_LEVEL |
| ----------- | -------------- | --------- |
| `alg.CRC16` | CRC16 checksum | `3.0`     |
| `alg.CRC32` | CRC32 checksum | `3.0`     |

### Type

```ts
function createCrypto(algorithmId: typeof alg.CRC16 | typeof alg.CRC32): CRCCrypto | undefined
```

### Parameters

#### CRCData

| Type                                                   | Description      |
| ------------------------------------------------------ | ---------------- |
| `number[]\|ArrayBuffer\|Uint8Array` | Data to checksum |

## CRCCrypto

CRC16/CRC32 checksum instance supporting only `encrypt()`.

### Methods

#### encrypt

Calculate a CRC checksum in little-endian form

```ts
encrypt(data: createCrypto.CRCData): CRCResult | undefined
```

##### CRCResult

| Property | Type                     | Description                        |
| -------- | ------------------------ | ---------------------------------- |
| data     | `ArrayBuffer` | CRC checksum in little-endian form |
| length   | `number`      | Data length                        |

### Example

```js
import { alg, createCrypto } from '@zos/crypto'

const crc16 = createCrypto(alg.CRC16)
if (!crc16) throw new Error('Failed to create CRC16 instance')
const crc16Result = crc16.encrypt([1, 2, 3])

const crc32 = createCrypto(alg.CRC32)
if (!crc32) throw new Error('Failed to create CRC32 instance')
const crc32Result = crc32.encrypt(new Uint8Array([1, 2, 3]))
```

---

## MD5 and SHA Digests

### Import

```js
import { alg, createCrypto } from '@zos/crypto'
```

## createCrypto

Create a digest instance. Pass the HMAC key through `private_key`.

| algorithmId        | Description         | API_LEVEL |
| ------------------ | ------------------- | --------- |
| `alg.MD5`          | MD5 digest          | `3.0`     |
| `alg.HMACMD5`      | HMAC-MD5 digest     | `3.0`     |
| `alg.SHA_256`      | SHA-256 digest      | `3.0`     |
| `alg.HMAC_SHA_256` | HMAC-SHA-256 digest | `3.0`     |
| `alg.SHA_1`        | SHA-1 digest        | `3.0`     |
| `alg.HMAC_SHA_1`   | HMAC-SHA-1 digest   | `3.0`     |

### Type

```ts
function createCrypto(
  algorithmId: typeof alg.MD5 | typeof alg.SHA_256 | typeof alg.SHA_1,
  option?: DigestOptions,
): DigestCrypto | undefined
function createCrypto(
  algorithmId: typeof alg.HMACMD5 | typeof alg.HMAC_SHA_256 | typeof alg.HMAC_SHA_1,
  option: HMACOptions,
): DigestCrypto | undefined
```

### Parameters

#### DigestData

| Type                                                   | Description    |
| ------------------------------------------------------ | -------------- |
| `number[]\|ArrayBuffer\|Uint8Array` | Data to digest |

#### DigestOptions

| Property    | Type                             | Required | DefaultValue | Description                                            |
| ----------- | -------------------------------- | -------- | ------------ | ------------------------------------------------------ |
| key_encrypt | `boolean\|number` | N        | -            | Whether the key is encrypted again by the hardware key |

#### HMACOptions

| Property    | Type                             | Required | DefaultValue | Description                                            |
| ----------- | -------------------------------- | -------- | ------------ | ------------------------------------------------------ |
| private_key | `DigestData`          | Y        | -            | Key used by HMAC algorithms                            |
| key_encrypt | `boolean\|number` | N        | -            | Whether the key is encrypted again by the hardware key |

## DigestCrypto

MD5, SHA, and HMAC digest instance supporting one-shot and streaming calculation.

### Methods

#### encrypt

Calculate a digest in one call

```ts
encrypt(data: createCrypto.DigestData): DigestResult | undefined
```

##### DigestResult

| Property   | Type                     | Description   |
| ---------- | ------------------------ | ------------- |
| md_content | `ArrayBuffer` | Digest data   |
| length     | `number`      | Digest length |

#### start

Start streaming digest calculation

```ts
start(): void
```

#### update

Append a data chunk

```ts
update(data: createCrypto.DigestData): void
```

#### finish

Finish streaming calculation and return the digest

```ts
finish(): DigestResult | undefined
```

##### DigestResult

| Property   | Type                     | Description   |
| ---------- | ------------------------ | ------------- |
| md_content | `ArrayBuffer` | Digest data   |
| length     | `number`      | Digest length |

### Example

```js
import { alg, createCrypto } from '@zos/crypto'

const digest = createCrypto(alg.HMAC_SHA_256, { private_key: [1, 2, 3] })
if (!digest) throw new Error('Failed to create digest instance')

const oneShot = digest.encrypt([65, 66, 67])

digest.start()
digest.update([65])
digest.update([66, 67])
const streamed = digest.finish()
```

---

## ECDSA

### Import

```js
import { alg, createCrypto, ecp_dp } from '@zos/crypto'
```

## createCrypto

Create an ECDSA digital signature instance. The default curve is `ecp_dp.SECP256K1`.

| Value              | Description                       | API_LEVEL |
| ------------------ | --------------------------------- | --------- |
| `alg.ECDSA`        | ECDSA digital signature           | `3.0`     |
| `ecp_dp.SECP192K1` | SECP192K1 elliptic curve          | `3.0`     |
| `ecp_dp.SECP224K1` | SECP224K1 elliptic curve          | `3.0`     |
| `ecp_dp.SECP256K1` | SECP256K1 elliptic curve; default | `3.0`     |

### Type

```ts
function createCrypto(algorithmId: typeof alg.ECDSA, option?: ECDSAOptions): ECDSACrypto | undefined
```

### Parameters

#### ECDSAData

| Type                                                   | Description     |
| ------------------------------------------------------ | --------------- |
| `number[]\|ArrayBuffer\|Uint8Array` | Data to process |

#### ECDSAOptions

| Property    | Type                                                                                           | Required | DefaultValue | Description                                              |
| ----------- | ---------------------------------------------------------------------------------------------- | -------- | ------------ | -------------------------------------------------------- |
| ecp_dp_mode | `typeof ecp_dp.SECP192K1\|typeof ecp_dp.SECP224K1\|typeof ecp_dp.SECP256K1` | N        | -            | Elliptic curve parameter; defaults to `ecp_dp.SECP256K1` |
| key_encrypt | `boolean\|number`                                                               | N        | -            | Whether the key is encrypted again by the hardware key   |
| private_key | `ECDSAData`                                                                         | N        | -            | Existing private key                                     |
| pub_key     | `ECDSAData`                                                                         | N        | -            | Existing public key                                      |

## ECDSACrypto

ECDSA instance for key-pair creation, signing, and signature verification.

### Methods

#### createChiper

Create an ECDSA public/private key pair; returns `undefined` on failure

```ts
createChiper(): ECDSAKeyResult | undefined
```

##### ECDSAKeyResult

| Property           | Type                     | Description        |
| ------------------ | ------------------------ | ------------------ |
| private_key_length | `number`      | Private key length |
| private_key        | `ArrayBuffer` | Private key data   |
| pub_key_length     | `number`      | Public key length  |
| pub_key            | `ArrayBuffer` | Public key data    |

#### encrypt

Generate a digital signature for data

```ts
encrypt(
      data: createCrypto.ECDSAData,
      option: Options,
    ): ECDSACipherResult | undefined
```

##### Options

| Property    | Type                                                | Required | DefaultValue | Description                                            |
| ----------- | --------------------------------------------------- | -------- | ------------ | ------------------------------------------------------ |
| digest_type | `typeof alg.MD5\|typeof alg.HMACMD5` | Y        | -            | Digest algorithm; supports `alg.MD5` and `alg.HMACMD5` |

##### ECDSACipherResult

| Property | Type                     | Description            |
| -------- | ------------------------ | ---------------------- |
| data     | `ArrayBuffer` | Digital signature data |
| length   | `number`      | Data length            |

#### decrypt

Verify source data with signature data

```ts
decrypt(
      data: createCrypto.ECDSAData,
      option: Options,
    ): ECDSACipherResult | undefined
```

##### Options

| Property | Type                                | Required | DefaultValue | Description                 |
| -------- | ----------------------------------- | -------- | ------------ | --------------------------- |
| sig_data | `createCrypto.ECDSAData` | Y        | -            | Digital signature to verify |

##### ECDSACipherResult

| Property | Type                     | Description                        |
| -------- | ------------------------ | ---------------------------------- |
| data     | `ArrayBuffer` | Signature verification result data |
| length   | `number`      | Data length                        |

### Example

```js
import { alg, createCrypto, ecp_dp } from '@zos/crypto'

const source = new Uint8Array([1, 2, 3])
const ecdsa = createCrypto(alg.ECDSA, { ecp_dp_mode: ecp_dp.SECP256K1 })
if (!ecdsa) throw new Error('Failed to create ECDSA instance')

const keys = ecdsa.createChiper()
const signature = ecdsa.encrypt(source, { digest_type: alg.MD5 })
if (signature) {
  const verified = ecdsa.decrypt(source, { sig_data: signature.data })
}
```

---

## encryptKey

### Import

```js
import { encryptKey } from '@zos/crypto'
```

### Typings

- Description: Encrypt data with the firmware PUF hardware module using AES. Input length must be a multiple of 16 bytes; returns `undefined` on failure
- API_LEVEL: 3.0
- Signature: `function encryptKey(data: encryptKey.CryptoData): ArrayBuffer | undefined`

> Start from API_LEVEL `3.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Encrypt data with the firmware PUF hardware module using AES. Input length must be a multiple of 16 bytes; returns `undefined` on failure.

## Type

```ts
function encryptKey(data: CryptoData): ArrayBuffer | undefined
```

## Parameters

### CryptoData

| Type                                                   | Description     |
| ------------------------------------------------------ | --------------- |
| `number[]\|ArrayBuffer\|Uint8Array` | Data to encrypt |

## Example

```js
import { encryptKey } from '@zos/crypto'

const key = new Uint8Array(16)
const encryptedKey = encryptKey(key)
```

---

## getRandomValues

### Import

```js
import { getRandomValues } from '@zos/crypto'
```

### Typings

- Description: Fills the supplied `Uint8Array` with hardware-generated random values and returns the same array object. Throws an exception on failure
- API_LEVEL: 5.0
- Signature: `function getRandomValues(array: getRandomValues.InputArray): getRandomValues.Result`

> Start from API_LEVEL `5.0` . Please refer to [API_LEVEL](https://docs.zepp.com/docs/guides/framework/device/compatibility/).

Fills the supplied `Uint8Array` with hardware-generated random values and returns the same array object. Throws an exception on failure.

## Type

```ts
function getRandomValues(array: InputArray): Result
```

## Parameters

### InputArray

| Type                    | Description                                                    |
| ----------------------- | -------------------------------------------------------------- |
| `Uint8Array` | The `Uint8Array` to fill with hardware-generated random values |

### Result

| Type                    | Description                                  |
| ----------------------- | -------------------------------------------- |
| `Uint8Array` | The original array filled with random values |

## Example

```js
import { getRandomValues } from '@zos/crypto'

const bytes = new Uint8Array(16)
getRandomValues(bytes)
console.log(bytes)
```

---
