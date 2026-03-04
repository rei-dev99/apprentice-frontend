# props でデータのやり取りができる

猫の画像のコンポーネントを使用します。一行目に h1 で 「Cute Cat」、二行目に以下の猫の画像を2つ横並びで表示してください。猫の画像のコンポーネントは別ファイルに分割してあります。

[https://i.imgur.com/O3EIPHpb.jpg](https://i.imgur.com/O3EIPHpb.jpg)

## 1. props

猫の画像のサイズを `width` と `height` という props で指定できるようにしてください。

- - -

```jsx
import Cat from "./cat"

function App() {

  return (
    <>
      <Cat
        size={400}
      />
    </>
  )
}

export default App
```

```jsx
import './App.css'

export default function Cat({size}) {
  return (
    <div className="card">
        <img src="https://i.imgur.com/O3EIPHpb.jpg" width={size} height={size} alt="Cute cat"/>
    </div>
  );
}
```

## 2. デフォルト値

props が指定されていない場合は、デフォルトで `width` と `height` が `200px` になるようにしてください。

- - -

```jsx
import './App.css'

export default function Cat({size = 200}) {
  return (
    <div className="card">
        <img src="https://i.imgur.com/O3EIPHpb.jpg" width={size} height={size} />
    </div>
  );
}
```

## 3. コンポーネントのネスト

コンポーネントはネストすることができます。

猫の画像のコンポーネントを、以下のようにネストして表示してください。

```jsx
function Card({ children }) {
  return (
    <div className="card">
      {/* コードを完成させてください */}
    </div>
  );
}

export default function CatList() {
  return (
    <Card>
      <Cat
        {/* コードを完成させてください */}
      />
    </Card>
  );
}
```

- - -

```jsx
import Cat from "./cat"

function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}

function App() {
  return (
    <Card>
      <Cat size={500} />
      <Cat size={300} />
    </Card>
  )
}

export default App
```