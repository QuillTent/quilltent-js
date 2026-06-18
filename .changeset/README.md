# Changesets

This folder is managed by [Changesets](https://github.com/changesets/changesets).

To record a change for release, run `pnpm changeset`, pick the affected packages,
choose a semver bump (patch/minor/major), and write a short summary. The generated
markdown file should be committed alongside your code change.

Release happens via CI: merging the auto-generated "Version Packages" PR runs
`changeset publish` with npm provenance (OIDC trusted publishing).
