# コンポーネントを分割できる

コンポーネントを分割することで、再利用がしやすく、取り回しが簡単になります。

猫の画像のコンポーネントを使用します。一行目に h1 で 「Cute Cat」、二行目に以下の猫の画像を2つ横並びで表示してください。

[https://i.imgur.com/O3EIPHpb.jpg](https://i.imgur.com/O3EIPHpb.jpg)

## 1. コンポーネントのインポートとエクスポート

猫の画像を別のファイルにエクスポートし（分割し）、コンポーネントとしてインポートしてください。

```jsx
import Cat from "./cat"

function App() {

  return (
    <>
      <Cat />
      <Cat />
    </>
  )
}

export default App
```

```jsx
import './App.css'

export default function Cat() {
  return (
    <>
      <h1>Cute Cat</h1>
      <div className="card">
        <img src="https://i.imgur.com/O3EIPHpb.jpg" alt="Cute cat" />
      </div>
    </>
  );
}

```