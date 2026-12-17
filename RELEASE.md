# Release notes for maintainers

This repo is the content source for Descript's agent plugin across Cursor,
Claude Code, Antigravity, Codex, and the OpenAI (ChatGPT) app. It is the source
of truth; publishing to each surface is a separate, deliberate step. Nothing in
this repo publishes or submits anything on its own.

## Plugin identity

- **Repo package name:** `descript` — used for direct installs (Cursor, Claude
  Code, Codex, Antigravity). Preserve it; direct installs depend on it.
- **Published OpenAI (ChatGPT) app identity:** `app-69f0dc45f6048191876c14c1016fe778`.
  This is the identity of the already-published ChatGPT app. It is NOT the repo
  package name, and the two must not be conflated.

## Refreshing the OpenAI (ChatGPT) listing

When updating the live OpenAI app from this repo:

- **Start from the published package.** In the OpenAI portal, download the
  release ZIP of the published version. Diff it against this repo, carry the
  changes forward, bump the version, and upload the result as a new version of
  the existing plugin.
- **Preserve the published package identity.** Keep the downloaded release's
  package identity (`app-69f0dc45f6048191876c14c1016fe778`), including the
  server key in its `.mcp.json`. Do not replace it with the repo's `descript`
  name.
- **Take content from this repo.** That covers the listing metadata
  (`extensions.com.openai.interface` in `plugin.json`), the skills, each skill's
  icon and MCP dependency file (`skills/<skill>/agents/openai.yaml`, with the
  icon in `skills/<skill>/assets/`), and the OAuth settings below.
- **Keep the OAuth settings complete.** The `extensions["com.openai"].auth`
  block in the package's `.mcp.json` must match the one in this repo's
  `mcp.json`. OpenAI treats the uploaded block as the plugin's complete OAuth
  configuration, so any setting left out is removed. Change OAuth settings in
  this repo first, then carry the whole block into the package.
- **Check the settings diff before publishing.** After an upload, the portal
  shows how the uploaded MCP settings differ from the live ones. Confirm that
  only the intended settings changed.
- **Do not rename the live plugin or create a new listing.** Renaming the live
  app or spinning up a second listing would orphan the existing app and its
  users.

## Direct installs (Cursor, Claude Code, Codex, Antigravity)

Direct installs read this repo's manifests as-is and keep the `descript` package
name. No portal step is involved; a merge to `main` is what ships them. See the
README for per-harness install, refresh, and OAuth details.

## Official MCP Registry

`server.json` describes the hosted server as `io.github.descriptinc/descript`.
Its version tracks the Registry listing independently of the plugin manifests.
The listing points to the existing MCP endpoint and uses its existing OAuth flow.

To publish, you need Write access to this repository (the PM team already has it):

1. For an update, change `server.json` and increment its version in a PR. The first
   publication uses the initial `1.0.0` listing.
2. Wait for CI to pass and the reviewed PR to merge to `main`.
3. Open [Actions → Publish MCP Registry listing](https://github.com/descriptinc/descript-mcp/actions/workflows/publish-mcp.yml).
4. Select **Run workflow**, choose **main**, and run it. Runs on other branches
   are skipped. The workflow publishes the commit selected when the run starts.
5. Check the run's summary for the published version and commit, then confirm it
   in the [Registry API](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.descriptinc%2Fdescript).

The workflow authenticates through GitHub OIDC. Maintainers do not need a PAT,
Registry secret, local publisher installation, or organization-owner access.
There is no separate environment approval after clicking **Run workflow**.
Merging a PR alone does not publish to the Registry. This workflow only publishes
Registry metadata; connector marketplace submissions are separate.

Run `npm run validate:registry` to check the endpoint and validate the listing
against the Registry's API without publishing. This check requires network access
and also runs in PR CI and before publishing. If the Registry is unavailable,
retry validation when it recovers.

The publisher version is pinned in the workflow and its Sigstore bundle is
verified before execution. Update that pin deliberately when upgrading.
See the [Registry quickstart](https://github.com/modelcontextprotocol/registry/blob/main/docs/modelcontextprotocol-io/quickstart.mdx)
and [GitHub Actions guide](https://github.com/modelcontextprotocol/registry/blob/main/docs/modelcontextprotocol-io/github-actions.mdx).
