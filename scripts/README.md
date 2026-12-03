# scripts/

One wrapper per phase step for `fab` and `rayfin`. Before first use of any command, run `<cmd> --help` and record the exact flags here (CLAUDE.md rule 3). Use `-f` on `fab import` / `fab export`.

## Verified flags

### `fab api` (fab 1.8.0, from `fab api --help`)

`fab api <endpoint> [-X method] [-i body] [-A audience] [-P k=v,...] [-H k=v,...] [-q jmespath] [--show_headers]`

- Default method is `get`; audience is `fabric` (others: `storage`, `azure`, `powerbi`).
- The JMESPath query runs on the whole response, so response fields sit under `text`, e.g. `-q "text.value[].{name:displayName,id:id}"`.
- Used so far (read-only): `workspaces/<id>/folders`, `workspaces/<id>/folders/<folderId>`, `workspaces/<id>`, `capacities`.

### `rayfin up` (from `npx rayfin up --help`, run in `apps/rayfin`)

Deploys the app to Fabric as a Rayfin item. Build is wired in (staticHosting `buildCommand: npm run build:fabric`, functions `buildCommand: npm run build`).

`npx rayfin up --workspace-id <id> --item-name <name> [options]`

- `--workspace-id <id>` Fabric workspace GUID to deploy into (or `-w/--workspace <name>`, or `--workspace-uri <portal url>`).
- `--item-name <name>` Fabric item display name (defaults to the `id` in `rayfin.yml`, i.e. `capinsights`). For our deploy: `ci-capinsights`.
- `-n, --dry-run` Validate local inputs and resolve the workspace without deploying — run this first.
- `--exclude-services staticHosting,functions` Skip build/package/deploy of those services (runtime settings unchanged).
- `--force` Allow **destructive** data-schema changes (possible data loss). Do NOT use — this app has no data service (`services.data.enabled: false`).
- `-y, --yes` Auto-accept confirmation prompts. `--env-file` defaults to `rayfin/.env`.
- Subcommands (read-only): `rayfin up status`, `rayfin up list`.
- Auth is `npx rayfin login` — the **user** runs that (session convention); Claude only deploys once logged in.
- Target is already our SE&I workspace in `rayfin/rayfin.yml` (`415f790e-a590-4b59-b30a-c3a70a48de1e`); `scripts/set_app_target.py` is only for retargeting to another workspace.
