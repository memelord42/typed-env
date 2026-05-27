# typed-env

Zero-dependency typed environment variable parser with validation.

## Usage

```js
import { string, number, port, boolean, url, choice } from "@memelord42/typed-env";

const config = {
  host: string("HOST", "localhost"),
  port: port("PORT", 3000),
  debug: boolean("DEBUG", false),
  databaseUrl: url("DATABASE_URL"),
  nodeEnv: choice("NODE_ENV", ["development", "production", "test"], "development"),
};
```

## API

| Function | Description |
|---|---|
| `string(key, default?)` | String value, required unless default provided |
| `number(key, default?)` | Numeric value |
| `integer(key, default?)` | Integer value |
| `boolean(key, default?)` | Boolean (true/false/1/0/yes/no) |
| `port(key, default?)` | Port number (1-65535) |
| `url(key, default?)` | Valid URL string |
| `choice(key, choices, default?)` | One of allowed values |
| `csv(key, default?)` | Comma-separated list |
| `json(key, default?)` | JSON-parsed value |
| `optional(fn, key, default?)` | Optional — returns default if not set |

## Installation

```bash
npm install @memelord42/typed-env
```
