// typed-env — zero-dependency environment variable parser

export function string(key, defaultValue) {
  const val = process.env[key];
  if (val !== undefined) return val;
  if (defaultValue !== undefined) return defaultValue;
  throw new Error(`Missing required env var: ${key}`);
}

export function number(key, defaultValue) {
  const val = string(key, defaultValue !== undefined ? String(defaultValue) : undefined);
  const num = Number(val);
  if (isNaN(num)) throw new Error(`Env var ${key} must be a number, got: ${val}`);
  return num;
}

export function integer(key, defaultValue) {
  const num = number(key, defaultValue !== undefined ? defaultValue : undefined);
  if (!Number.isInteger(num)) throw new Error(`Env var ${key} must be an integer, got: ${num}`);
  return num;
}

export function boolean(key, defaultValue) {
  const val = process.env[key];
  if (val === undefined) {
    if (defaultValue !== undefined) return defaultValue;
    throw new Error(`Missing required env var: ${key}`);
  }
  const lower = val.toLowerCase();
  if (lower === "true" || lower === "1" || lower === "yes") return true;
  if (lower === "false" || lower === "0" || lower === "no") return false;
  throw new Error(`Env var ${key} must be a boolean (true/false/1/0/yes/no), got: ${val}`);
}

export function port(key, defaultValue) {
  const num = integer(key, defaultValue);
  if (num < 1 || num > 65535) throw new Error(`Env var ${key} must be a valid port (1-65535), got: ${num}`);
  return num;
}

export function url(key, defaultValue) {
  const val = string(key, defaultValue !== undefined ? defaultValue : undefined);
  try { new URL(val); return val; }
  catch { throw new Error(`Env var ${key} must be a valid URL, got: ${val}`); }
}

export function choice(key, choices, defaultValue) {
  const val = string(key, defaultValue);
  if (!choices.includes(val)) throw new Error(`Env var ${key} must be one of [${choices.join(", ")}], got: ${val}`);
  return val;
}

export function csv(key, defaultValue) {
  const val = string(key, defaultValue !== undefined ? defaultValue.join(",") : undefined);
  return val.split(",").map(s => s.trim()).filter(Boolean);
}

export function json(key, defaultValue) {
  const val = string(key, defaultValue !== undefined ? JSON.stringify(defaultValue) : undefined);
  try { return JSON.parse(val); }
  catch { throw new Error(`Env var ${key} must be valid JSON, got: ${val}`); }
}

export function optional(fn, key, defaultValue) {
  if (process.env[key] === undefined) return defaultValue;
  return fn(key, defaultValue);
}
