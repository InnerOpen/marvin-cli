import { Command } from "commander";
import { clientFactory } from "../../shared/clients.js";
import { renderData } from "../../output.js";
import { getOutputMode, type PlatformCommandOptions } from "../../shared/types.js";
import { addDataOptions, readJsonInput } from "../../shared/json-input.js";
import { handleCommandError } from "../../shared/error-handler.js";
import { say } from "../../shared/io.js";

export function registerPlatformFormCommands(parent: Command): void {
  const forms = parent
    .command("forms")
    .description("Forms: the public definition and submit endpoints of a submittable entry type");

  // Get published form (Publishing API)
  forms
    .command("get-published <slug>")
    .description("Get a published form by slug (Publishing API)")
    .action(async function(this: Command, slug: string) {
      try {
        const opts = this.optsWithGlobals<PlatformCommandOptions>();
        const client = await clientFactory.createPlatformClient(opts);
        const workspace = await client.workspaces.getCurrent();

        const form = await client.forms.getPublishedForm(workspace.slug ?? '', slug);
        renderData(form, getOutputMode(opts));
      } catch (error) {
        handleCommandError(error);
      }
    });

  // Submit to published form (Publishing API)
  addDataOptions(forms
    .command("submit <slug>")
    .description("Submit data to a published form (Publishing API)"), "submission data")
    .action(async function(this: Command, slug: string, cmdOpts) {
      try {
        const data = await readJsonInput(cmdOpts);

        const opts = this.optsWithGlobals<PlatformCommandOptions>();
        const client = await clientFactory.createPlatformClient(opts);
        const workspace = await client.workspaces.getCurrent();

        const submission = await client.forms.submitForm(workspace.slug ?? '', slug, data);
        say(`✓ Submitted to form: ${slug}`);
        renderData(submission, getOutputMode(opts));
      } catch (error) {
        handleCommandError(error);
      }
    });
}
