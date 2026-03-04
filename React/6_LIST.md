# リストをレンダーできる

## 1. リストをレンダー

TODO のリストをレンダーしてください。

以下のコンポーネントを完成させてください。

```jsx
export default function TodoList() {
  const todos = [
    { text: "Reactのドキュメントを読む" },
    { text: "Reactの練習問題を解く" },
    // 他のTODOアイテム
  ];

  return (
    <div>
      <ul>
        {/* TODO のテキストを map を使用してレンダーしてください */}
      </ul>
    </div>
  );
}
```

- - -

```jsx
export default function App() {
  const todos = [
    { text: "Reactのドキュメントを読む" },
    { text: "Reactの練習問題を解く" },
    // 他のTODOアイテム
  ];

  const listItems = todos.map(todo => <li>{todo.text}</li>);

  return (
    <div>
      <ul>
        {/* TODO のテキストを map を使用してレンダーしてください */}
        {listItems}
      </ul>
    </div>
  );
}
```