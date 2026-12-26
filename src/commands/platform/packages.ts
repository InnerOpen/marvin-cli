/**
 * `marvin platform packages` — preview or apply a package file.
 *
 * A package is a named, versioned bundle of blueprints (entry types, record types, workflows...). Installing creates what is
 * missing and never overwrites; an update of an installed package adds new fields and, for a record type that already takes
 * files, new file types. Workspace owners and admins only. The file is the package's JSON, sent as it was read.
 */

import { readFile } from "node:fs/promises";
import { Command } from "commander";
import { clientFactory } from "../../shared/clients.js";
import { renderData } from "../../output.js";
import { getOutputMode, type PlatformCommandOptions } from "../../shared/types.js";
import { handleCommandError } from "../../shared/error-handler.js";

interface PackageItem { slug: string; kind: string; name: string; status: string; detail: string }
interface PackageResult { package: string; name: string; items: PackageItem[]; created: number; existing: number; blocked: number; updated?: number; current?: number; edited?: number }

const line = (text: string): void => { process.stdout.write(`${text}\n`); };

/** The package file's JSON, or a plain error naming the file. */
async function readManifest(file: string): Promise<Record<string, unknown>> {
  let text: string;
  try {
    text = await readFile(file, "utf8");
  } catch (error) {
    throw new Error(`Could not read ${file}: ${(error as Error).message}`);
  }
  try {
    const manifest = JSON.parse(text) as unknown;
    if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) throw new Error("not a JSON object");
    return manifest as Record<string, unknown>;
  } catch (error) {
    throw new Error(`${file} is not a package file: ${(error as Error).message}`);
  }
}

function renderResult(result: PackageResult, heading: string): void {
  line(`${heading}: ${result.name} (${result.package})`);
  for (const item of result.items) line(`  ${item.status.padEnd(8)} ${item.kind} ${item.name}${item.detail ? ` — ${item.detail}` : ""}`);
  const counts = [`created ${result.created}`, `existing ${result.existing}`, `blocked ${result.blocked}`];
  if (result.updated !== undefined) counts.push(`updated ${result.updated}`);
  if (result.current !== undefined) counts.push(`current ${result.current}`);
  if (result.edited !== undefined) counts.push(`edited here ${result.edited}`);
  line(`  ${counts.join(", ")}`);
}

export function registerPackageCommands(parent: Command): void {
  const packages = parent
    .command("packages")
    .description("Packages: bundles of entry types, record types and workflows a workspace installs; preview a package file, or update an installed package from one");

  packages
    .command("update <file>")
    .description("Bring an installed package up to a package file's version (adds fields and file types; never removes or overwrites)")
    .option("--dry-run", "Show what the update would do and change nothing")
    .option("--replace-edits", "Also replace what was changed here since the install (left alone by default)")
    .action(async function(this: Command, file: string, cmdOpts: { dryRun?: boolean; replaceEdits?: boolean }) {
      try {
        const opts = this.optsWithGlobals<PlatformCommandOptions>();
        const manifest = await readManifest(file);
        const client = await clientFactory.createPlatformClient(opts);
        const endpoint = cmdOpts.dryRun ? "/api/groups/packages/update/preview" : "/api/groups/packages/update";
        const result = await client.request<PackageResult>("POST", endpoint, { body: manifest, params: { replace_edits: Boolean(cmdOpts.replaceEdits) } });
        const mode = getOutputMode(opts);
        if (mode === "table") renderResult(result, cmdOpts.dryRun ? "Would update" : "Updated");
        else renderData(result, mode);
      } catch (error) {
        handleCommandError(error);
      }
    });

  packages
    .command("preview <file>")
    .description("What installing a package file would do, per blueprint (changes nothing)")
    .action(async function(this: Command, file: string) {
      try {
        const opts = this.optsWithGlobals<PlatformCommandOptions>();
        const manifest = await readManifest(file);
        const client = await clientFactory.createPlatformClient(opts);
        const result = await client.request<PackageResult>("POST", "/api/groups/packages/preview", { body: manifest });
        const mode = getOutputMode(opts);
        if (mode === "table") renderResult(result, "Would install");
        else renderData(result, mode);
      } catch (error) {
        handleCommandError(error);
      }
    });
}
