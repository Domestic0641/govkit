# Evidence: fix-and-prove-v2-gaps

## 0.1 Start gate

- Integration: `speed-up-slow-checkers` is in `main` (`git merge-base --is-ancestor 410e73fb2 main` true; archived 2026-11-28).
- Merge: `git merge main` into `change/fix-and-prove-v2-gaps`.
- **K0 = `4a08dafbaa3939694e71f9265d968a775c8ef85a`** (merge commit; the old kit).
- Preflight: `node .openspec-kit/bin/openspec-preflight.mjs --change fix-and-prove-v2-gaps` returned `ok: true`, `status: ready`, OpenSpec 1.14.1 (required 1.14.1).
- Bundle hashes (`sha256sum`) match `evidence/rebuild/README.md`:
  - `u.bundle` a2e4fc263bb65eb4ba5dc91d7dc0a404ac7357418c1cf0312d97266e96b13448: match
  - `u-l1.bundle` 64e539e48f2c569ca6c0584c2658d5b8f59de5ecbc6e485d8f79040d8dab051e: match
  - `u-l2.bundle` 5df6c563948b2d4667244e61a12530a91a15549ec22d46bbf3c8b7939af5cf08: match
