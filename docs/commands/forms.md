# Forms

A form is a submittable [entry type](entry-types.md): create and edit it there, and read what was
submitted as entries of that type. These commands call the two public Publishing API endpoints a site
uses.

## Commands

```bash
marvin platform forms get-published <slug>
marvin platform forms submit <slug> (--data <json|@file|-> | --file <path>)
```

`--data` takes inline JSON, `@path` to read a file, or `-` to read stdin; `--file <path>` is the same
as `--data @path`. With neither, the command reads piped stdin.

## Published forms (Publishing API)

```bash
marvin platform forms get-published contact
marvin platform forms submit contact --data '{"name": "Ada", "email": "ada@example.com", "message": "Hello"}'
```

Both resolve the current workspace's slug and call the public endpoint for the form with the given
`<slug>` (the form's slug, not its id).

- `get-published` prints the published form definition.
- `submit` sends the JSON body as a submission, prints `Submitted to form: <slug>` on stderr and the stored submission on stdout.
