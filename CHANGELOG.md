# Changelog

## Unreleased

- Allow role-less track creation and add `return` as a `create_track` type.

## 0.3.1

- Add transport cue intents: `locate` by `cue_name`, and `create_cue`, `rename_cue`, `delete_cue`.
- Add `mixer.set_routing` for track input and output routing, with optional `sub_routing_name`.

## 0.3.0

- Add the `parameters` domain (`increase`, `decrease`, `set`) for explicit device-parameter control.
- Add `src/v0_2` (v0.2 baseline) and `src/v0_3`; package root now serves v0.3, `./v0_2` serves v0.2.
- Add `schema/mip-0.2.schema.json` and `schema/mip-0.3.schema.json`.

## 0.2.0

- Update the canonical protocol to v0.2.

## 0.1.0

- Initial Musical Intent Protocol v0.1 specification
- TypeScript types + Zod validation
- JSON Schema export
- Example intents and tests
