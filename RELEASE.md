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
- **Take content from this repo.** That covers the listing, review, and
  publication metadata (`extensions.com.openai` in `plugin.json`), the skills,
  each skill's icon and MCP dependency file (`skills/<skill>/agents/openai.yaml`,
  with the icon in `skills/<skill>/assets/`), and the OAuth settings below.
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

## Releasing the ChatGPT extension (1.3.0)

1.3.0 adds the Descript sidebar in ChatGPT: a read-only project browser,
project and composition selection as context, and upload with progress. The
package changes live in `plugin.json` under `extensions["com.openai"]`:

- `interface`: listing copy, including the sidebar.
- `review.test_cases`: exactly 5 `positive` cases (`description`, `prompt`,
  `tools_triggered`, `expected_behavior`) and 3 `negative` cases
  (`description`, `prompt`, and, by repo rule, `expected_behavior`).
  `tools_triggered` lists exact MCP tool names, comma-separated. The cases
  follow the reviewer table in the extension v1 plan and need a reviewer Drive
  with a "Webinar demo" project, a "Demo" composition, an empty-result search,
  and a small sample media file.
- `review.demo_recording_url`: optional in the ZIP but required before MCP
  review. Omitting it keeps the value saved in the portal, so set it here or in
  **Review details** once the walkthrough video exists.
- `review.commerce` is optional. Omitting it keeps the portal's saved value.
- `publication.release_notes`: the 1.3.0 release notes. `countries` is omitted
  on purpose so existing country targeting is preserved.

`scripts/validate-portable-plugin.mjs` enforces the documented field set,
shapes, counts, and limits from
<https://developers.openai.com/plugins/deploy/submission#manifest-fields> and
<https://developers.openai.com/plugins/deploy/submission-errors>.

Never commit reviewer credentials, test-account details, or reviewer
instructions. Enter them in the submission portal only. The validator rejects
`reviewer_instructions` and credential-like keys and values.

The launcher tool name `open_descript` in the review test cases is provisional.
It is defined by the monorepo branch `claude/chatgpt-extension-browser`. If the
shipped name differs, update `tools_triggered` before building the ZIP.

Release order:

1. **Ship the server first.** The sidebar tools (`open_descript` and the
   updated `file_upload_ui` flow) must be deployed to
   `https://api.descript.com/v2/mcp` and rescanned in the portal before you
   submit the package: final submission requires "a successful, current tool
   scan" of the production server. New tools stay unavailable to users until
   they pass automated checks; changed tools keep their live definition while
   an update is held.
2. **One review at a time.** Only one review can be active per plugin. To
   submit 1.3.0 while 1.2.0 is in review, the portal requires waiting for the
   decision or cancelling the 1.2.0 review. Do not cancel it without an explicit
   decision from the release owner.
3. **Build the ZIP from the submitted 1.2.0 artifact.** Download the 1.2.0
   package from the portal, keep its package identity
   (`app-69f0dc45f6048191876c14c1016fe778`), and carry this repo's
   `plugin.json` metadata, skills, and complete OAuth block from `mcp.json`
   into it, as described above.
   As of this change, the 1.2.0 artifact is not in this repo; get it from the
   portal before building.
4. **Validate, then upload.** Run `npm run check` on this repo. Upload the ZIP,
   fix any Metadata & Skills findings, wait for the safety scans, and submit.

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
