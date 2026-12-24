# awd-binaries
Binary downloads for awd (unofficial builds)

## Herdr fork (Linux x86-64)

`herdr`・`awd-binaries`・`waw` を同じ親フォルダに置く。
`herdr` の変更（`extensions/herdr-fork-history/dist.ts` を含む）は先に commit。
Rust、Zig（PATH にない場合は `ZIG` に実行ファイルを指定）、strip、xz、ria が必要。

```sh
cd /src/awd-binaries
ria build herdr
ria build herdr-fork-history
ria release
```

- `build herdr` は Cargo の出力先に `CARGO_TARGET_DIR`（既定 `/tmp/herdr-target`）を使用。
  0.9.5 の既存の第三者表記を引き継ぐ。依存更新時は表記を見直してから基準版を変更する。
- `release` は両方の SHA256 を検証し、配布物を commit、`origin/main` に push する。
  GitHub Releases は使わない。成功後に `../waw/src/awd/herdr/Riafile` の版、配布コミット、SHA256 を更新する。
- `waw` 側の差分を確認して commit・push した後、利用先で `awd update`。
  起動済みの Pi では `/reload`。公式 `herdr` は置換しない。
