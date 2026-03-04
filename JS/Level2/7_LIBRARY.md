# ライブラリを使用できる

## 1. パッケージ管理ツール

パッケージ管理ツールとは、外部ライブラリを管理するためのツールです。他のプログラムから利用することを目的としたクラスや関数などのプログラムをまとめて、機能するようにしたものをライブラリ、もしくはパッケージと呼びます。

JavaScript では npm がパッケージ管理ツールとして使用されています。

npm を用いて、任意のパッケージを以下のことを実行してください。

- npm がなんのためにあるのか、プログラミング初心者にわかるように説明してください

npmとは、NodePackageManagerの略でNode.jsのパッケージを管理するツールです。npmを使用することで、公開されているパッケージの検索やインストール、不要になったパッケージの削除などを行うことができます。 Node.jsをインストールすると同時にnpmもインストールされます。

- 任意のディレクトリで `npm init` を実行し、`package.json` を作成してください
- 任意のパッケージをインストールしてください
- `package.json` 及び `package-lock.json` に追記されていることを確認してください

```js
{
  "name": "cowsay",
  "version": "1.0.0",
  "description": "cowsay",
  "license": "ISC",
  "author": "",
  "type": "commonjs",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  }
}
```