# GrowthSync Pencil Design Source

Public handoff repo for importing the GrowthSync Pencil design into another design-to-code tool.

## Files

- `main.pen` - primary Pencil design file.
- `pen/` - supporting Pencil library/assets required by this design file.
- `screenshots/homepage-reference.png` - PNG reference generated from Pencil CLI.

## Import Notes

Start with `main.pen`. If the import tool needs linked assets, keep the sibling `pen/` folder next to it.

Target node/frame used for prior Pencil work:

```text
HxGXe
```

This repo intentionally does not include React, TypeScript, Tailwind, or any generated code.
