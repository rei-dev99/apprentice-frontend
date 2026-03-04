# コンポーネントを純粋に保つことができる

## 1. 純関数

コンポーネントを作成する際のポイントとして、コンポーネントを純粋に保つことが挙げられます。

[コンポーネントを純粋に保つ](https://ja.react.dev/learn/keeping-components-pure) を読んでください。

その上で、以下を行ってください。

- 純関数 (pure function) にはどのような特徴があるか説明してください

純純関数とは、入力が同じであれば常に同じ結果を返し、関数の外部の状態を変更しない関数のこと。
React においてコンポーネントは、props を入力として受け取り、その結果として JSX（UI）を返す純関数として設計することが推奨されている。

- 純関数でないこと（副作用を持つこと）のデメリットを説明してください

副作用を持つコンポーネントでは、同じ入力であっても異なる結果が生成される可能性がある。
その結果、UIの挙動が予測しづらくなり、再レンダリング時のバグやデバッグ困難の原因となる。

- 純関数にするためにはどのようなことに気をつければよいか説明してください

外部変数を直接変更しない。props や state を入力として扱う。コンポーネント外の値を書き換えない。レンダリング中に副作用を発生させない。

## 2. 純関数でないコンポーネントの修正

次の React コンポーネントは純関数ではありません。このコンポーネントを見て、どの部分が純関数の原則に反しているかを特定し、それを純関数のコンポーネントに修正してください。

```jsx
import React, { useState } from 'react';

let outsideCounter = 0;

export default function NonPureComponent() {
    const [counter, setCounter] = useState(0);

    function increment() {
        outsideCounter++;
        setCounter(counter + 1);
    }

    return (
        <div>
            <p>Counter: {counter}</p>
            <p>Outside Counter: {outsideCounter}</p>
            <button onClick={increment}>Increment</button>
        </div>
    );
}
```

- - -

`let outsideCounter = 0;`が問題で、コンポーネントの外の状態を変更しているから。Reactの管理から外れるため追跡できなくなる。

```jsx
import React, { useState } from 'react';

export default function App() {
  const [counter, setCounter] = useState(0);
  const [outsideCounter, setOutsideCounter] = useState(0);

  function increment() {
      setCounter(prev => prev + 1);
      setOutsideCounter(prev => prev + 1);
    }

    return (
      <div>
        <p>Counter: {counter}</p>
        <p>Outside Counter: {outsideCounter}</p>
        <button onClick={increment}>Increment</button>
      </div>
    );
}
```