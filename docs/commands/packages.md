# Packages

A package is a named, versioned bundle of blueprints (entry types, record types, workflows, collections) that a
workspace installs from one JSON file. These commands preview a package file and bring an installed package up to a
newer version of it. Run them with the target workspace active (`marvin workspace use <slug>`).

## Commands

```bash
marvin platform packages preview <file>
marvin platform packages update <file> [--dry-run] [--replace-edits]
```

!!! note "Required role"
    Packages are managed by workspace **OWNER** and **ADMIN** members; the server refuses everyone else.

## preview

What installing the file would do, one line per blueprint. Changes nothing.

```bash
marvin platform packages preview pattern-studio.marvin-package.json
```

## update

Brings an installed package up to the file's version. An update adds what is new: fields on entry types and record
types, how a record type is shown, and, for a record type that already takes files, new file types. It never removes
anything, never raises a size limit, and leaves what was edited in the workspace since the install alone unless
`--replace-edits` is given.

```bash
marvin platform packages update pattern-studio.marvin-package.json --dry-run
marvin platform packages update pattern-studio.marvin-package.json
```

`--dry-run` calls the update preview and changes nothing; run it first and read the lines. Each line shows a status
(`updated`, `current`, `edited`, `exists`...) and what changed, such as `now takes image/avif files`. With `--json`
the server's result is printed as it is.
