import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { build } from "vite";

const tarball = process.argv[2];
if (!tarball || process.argv.length !== 3) {
  throw new Error("Usage: npm run test:package -- path/to/monads-io.tgz");
}

const consumer = `
import { Either, Identity, Maybe, unwrap, UnwrapCustomError } from "monads-io";
import { fromMaybe, right, Ok, EitherType, gen as eitherGen } from "monads-io/either";
import { just, none, fromEitherRight, MaybeState, gen as maybeGen } from "monads-io/maybe";
import { from } from "monads-io/identity";
import type { Mapper } from "monads-io/types";

const increment: Mapper<number, number> = value => value + 1;
const input: Maybe<number> = just(41);
const result: Either<string, number> = fromMaybe(input.map(increment), "empty");
const output: Identity<number> = from(fromEitherRight(result).unwrap());

if (Either.right !== right || right !== Ok || Maybe.just !== just || Identity.from !== from) {
  throw new Error("Inconsistent root and subpath exports");
}
if (input.type !== MaybeState.Just || result.type !== EitherType.Right || unwrap(output) !== 42) {
  throw new Error("Unexpected monad conversion");
}
if (Either.gen !== eitherGen || Maybe.gen !== maybeGen) {
  throw new Error("Inconsistent gen exports");
}
const viaGen: Either<string, number> = eitherGen(function* () {
  return yield* result;
});
const missing = maybeGen(function* () {
  yield* input;
  return yield* none();
});
if (viaGen.getRight() !== 42 || !missing.isNone()) {
  throw new Error("Unexpected generator result");
}
try {
  none().unwrap();
  throw new Error("Expected unwrap to fail");
} catch (error) {
  if (!(error instanceof UnwrapCustomError)) throw error;
}
`;

const cwd = mkdtempSync(join(tmpdir(), "monads-io-consumer-"));
const tsc = resolve("node_modules/typescript/bin/tsc");
function run(...args) {
  execFileSync(process.execPath, args, { cwd, stdio: "inherit" });
}

async function checkTreeShaking() {
  const entry = join(cwd, "browser.js");
  writeFileSync(entry, 'export { just } from "monads-io/maybe";');
  const [bundle] = await build({
    configFile: false,
    root: cwd,
    build: {
      write: false,
      lib: { entry, name: "example", formats: ["iife"] }
    }
  });
  const files = bundle.output[0].moduleIds.map((id) => basename(id));
  assert(files.includes("maybe.mjs"), "Expected a separate Maybe module");
  assert(
    !files.includes("either.mjs"),
    "Unexpected Either code in a Maybe bundle"
  );
}

try {
  run(
    process.env.npm_execpath,
    "install",
    "--no-save",
    "--ignore-scripts",
    "--no-audit",
    "--no-fund",
    resolve(tarball)
  );

  writeFileSync(join(cwd, "consumer.cts"), consumer);
  writeFileSync(
    join(cwd, "consumer.mts"),
    `// @ts-expect-error The ESM entry point has named exports only.
import monads from "monads-io";
${consumer}`
  );

  const installed = join(cwd, "node_modules/monads-io");
  assert.deepEqual(
    readFileSync(join(installed, "favicon.svg")),
    readFileSync("favicon.svg")
  );

  const examples = [];
  for (const file of ["README.md", "docs/what-is-monad.md"]) {
    const markdown = readFileSync(join(installed, file), "utf8");
    const blocks = [...markdown.matchAll(/`{3}typescript\n([\s\S]*?)`{3}/g)];
    assert(blocks.length, `No TypeScript examples in ${file}`);
    for (const [, code] of blocks) {
      const name = `example-${examples.length}`;
      const expected = Array.from(
        code.matchAll(/\/\/ => (.*)/g),
        (match) => match[1]
      );
      writeFileSync(join(cwd, name + ".mts"), code);
      examples.push({ name, expected });
    }
  }

  const options = ["--strict", "--target", "ES2022", "--isolatedModules"];
  run(
    tsc,
    ...options,
    "--module",
    "NodeNext",
    "consumer.cts",
    "consumer.mts",
    ...examples.map(({ name }) => name + ".mts")
  );
  run(tsc, ...options, "--module", "preserve", "--noEmit", "consumer.mts");
  run("consumer.cjs");
  run("consumer.mjs");
  await checkTreeShaking();

  for (const { name, expected } of examples) {
    const output = execFileSync(process.execPath, [name + ".mjs"], {
      cwd,
      encoding: "utf8"
    });
    assert.deepEqual(output.trimEnd().split(/\r?\n/), expected, name);
  }
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
