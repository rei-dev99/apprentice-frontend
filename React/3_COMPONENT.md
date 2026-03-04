# コンポーネントを作成できる

## 1. コンポーネントとは

React におけるコンポーネントとは何かを、プログラミング初心者にもわかりやすく説明してください。

- - -

React におけるコンポーネントとは、
UI（画面）を構成する再利用可能な部品である。

Reactでは画面全体を一つのHTMLとして作るのではなく、
ボタン・カード・ヘッダーなどを小さな単位に分割して構築する。

また、Reactのコンポーネントは技術的には「UI を返す JavaScript の関数」として定義される。

コンポーネント化することで、
- 共通UIの再利用
- 保守性の向上
- 責務の分離
が可能になる。

## 2. JSX とは

React コンポーネントは、マークアップ（HTML のこと） を表現するために JSX という拡張構文を使用します。

JSX とは何か、また JSX の代表的なルールを説明してください。

- - -

JSX とは、JavaScript 内で HTML のような構文を書ける JavaScript の拡張構文。
JSXはHTMLそのものではなく、最終的には JavaScript のコード（React.createElement）へ変換される。

JSX の代表的なルール
- 複数要素を返す場合は単一の親要素で囲む
- 不要な要素を追加したくない場合は Fragment (<> </>) を使用する
- すべてのタグは閉じる必要がある
- HTML属性はキャメルケースで記述する（例：className, onClick）
- JavaScript の値を埋め込む場合は {} を使用する

```
<h1>{title}</h1>
```

## 3. JSX コンバータ

既存の HTML を JSX に変換する際には、[JSX コンバータ](https://transform.tools/html-to-jsx)を使用すると楽に変換ができます。

JSX コンバータを使用し、以下の HTML を JSX に変換してください。

```html
<h1 class="title">Hello, world!</h1>
<p class="text">This is a sample page.</p>
```

- - -

```jsx
<>
  <h1 className="title">Hello, world!</h1>
  <p className="text">This is a sample page.</p>
</>
```

## 4. コンポーネントの宣言

一行目に h1 で 「Cute Cat」、二行目に以下の猫の画像を2つ横並びで表示してください。

[https://i.imgur.com/O3EIPHpb.jpg](https://i.imgur.com/O3EIPHpb.jpg)

```jsx
import './App.css'

function App() {

  return (
    <>
      <h1>Cute Cat</h1>
      <div className="card">
        <img src="https://i.imgur.com/O3EIPHpb.jpg" />
        <img src="https://i.imgur.com/O3EIPHpb.jpg" />
      </div>
    </>
  )
}

export default App
```

```css
.card {
  padding: 2em;
  display: flex;
  gap: 2em;
}
```