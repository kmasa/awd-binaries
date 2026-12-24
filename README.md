# awd-binaries
Binary downloads for awd (unofficial builds)

## Herdr fork (Linux x86-64)

`herdr`・`awd-binaries` を同じ親フォルダに置く。
`herdr` の変更（`extensions/herdr-fork-history/dist.ts` を含む）は先に commit。
Rust、Zig 0.16.0（`ZIG` → `zig` → `python-zig` の順。`uv tool install ziglang==0.16.0` でも可）、strip、xz、ria が必要。

```sh
cd /src/awd-binaries
ria release
```

`ria release` だけで必要なビルドを呼び出す。`source` は不要。
本体は `extensions/` を除いた最終コミット、Pi 拡張は `dist.ts` とライセンスの内容で判定。
配布済みで差分がない場合は commit・push・ファイル更新を行わない。

- `ria release --no-build` は既存の配布物のみで公開。不足・不一致なら公開せず終了。
- 個別に作り直す場合は `ria build herdr` または `ria build herdr-fork-history`。
- `build herdr` は Cargo の出力先に `CARGO_TARGET_DIR`（既定 `/tmp/herdr-target`）を使用。
  0.9.5 の既存の第三者表記を引き継ぐ。依存更新時は表記を見直してから基準版を変更する。
- `release` は両方の SHA256 を検証し、配布物を commit、`origin/main` に push する。
  配布先は `herdr-fork/` と `herdr-fork-history/` に固定し、過去版は Git の履歴で管理する。
- 利用先の `awd update` は `main` 最新版を取得する。`waw` の版指定更新は不要。
  起動済みの Pi では `/reload`。公式 `herdr` は置換しない。
