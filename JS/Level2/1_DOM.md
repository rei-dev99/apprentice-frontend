# DOM 操作ができる

以下、ブログの投稿フォームを作成するための HTML です。この HTML を元に、JavaScript を `dom.js` に記載し、DOM 操作を行ってください。

```html
<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ブログ</title>
</head>
<body>
  <h1>ブログ</h1>
  <form id="post-form">
    <label for="title">タイトル：</label><br>
    <input type="text" id="title" name="title"><br>
    <label for="content">本文：</label><br>
    <textarea id="content" name="content"></textarea><br>
    <input type="submit" value="Submit">
  </form>
  <div id="posts"></div>
  <script src="dom.js"></script>
</body>
</html>
```

## 1. DOM とは

DOM とは何で、なんのためにあるのか、プログラミング初心者にわかるように説明してください。なお、DOM　とは API の一つなのですが、API とは何かも説明してください。

※ヒント: DOM はクライアントサイド（ブラウザ上でプログラムを実行する）に限定した話です。JavaScript の仕様そのものではないので区別して理解しましょう。HTML の操作をしたいときに JavaScript から DOM を利用するということであり、JavaScript と DOM は別物です。

DOMとは「Document Object Model」の略で、
- Webページの要素やコンテンツをツリー構造で表現したデータモデル
- HTMLやXMLドキュメントなどのマークアップ言語を、JavaScriptなどのプログラミング言語からアクセスできるようにするためのAPI（Application programming Interface）
としての役割があります。

HTMLドキュメントをツリー構造で表現して、ドキュメントを操作できるようにするためにDOMがある。

APIとは、ソフトウェアやアプリケーションを繋ぐインターフェース（接点）のことです。
DOM APIはDOMツリーを操作するためのプログラムインターフェースであり、JavaScript などのプログラムからDOMツリーを操作するためのメソッドやプロパティを提供するということで、DOM APIによってプログラムがDOMツリーを操作できるようになる。

## 2. 要素ノードの変更

JavaScript を使って、h1 タグのテキストを「シンプルブログ」変更してください。

- - -

```js
let h1 = document.querySelector("h1")
h1.innerText = "シンプルブログ"
```

## 3. イベントハンドラの設定

JavaScript を使って、フォームの送信ボタンをクリックしたときに、フォームに入力された内容（タイトルと本文）をコンソールに出力するようにしてください。

- - -

```js
const form = document.getElementById('post-form')
form.addEventListener('submit', function(e) {
  e.preventDefault()

  const title = document.getElementById('title').value
  const content = document.getElementById('content').value

  console.log(title)
  console.log(content)
})
```

## 4. 要素ノードの追加

JavaScript を使って、フォームの送信ボタンをクリックしたときに、フォームの内容を `#posts` の div タブ内に、以下の形式で表示するようにしてください。

```html
<div id="posts">
  <h2>入力されたタイトル</h2>
  <p>入力された本文</p>
</div>
```

- - -

```js
const form = document.getElementById('post-form')
form.addEventListener('submit', function(e) {
  e.preventDefault()

  const title = document.getElementById('title').value
  const content = document.getElementById('content').value

  getDiv = document.getElementById('posts')
  createh2 = document.createElement('h2')
  createP = document.createElement('p')

  createh2.innerHTML = title
  createP.innerHTML = content

  getDiv.append(createh2, createP)
})
```

## 5. 要素ノードの追加

JavaScript を使って、フォームの送信ボタンをクリックしたときに、フォームの中身を空にしてください。

- - -

```js
const form = document.getElementById('post-form')
form.addEventListener('submit', function(e) {
  e.preventDefault()

  const title = document.getElementById('title')
  const content = document.getElementById('content')

  getDiv = document.getElementById('posts')
  createh2 = document.createElement('h2')
  createP = document.createElement('p')

  createh2.innerHTML = title.value
  createP.innerHTML = content.value

  getDiv.append(createh2, createP)

  title.value = ""
  content.value = ""
})
```

## 6. スタイルの変更

JavaScript を使って、`#post-form` の div タブ上にマウスポインターを乗せたタイミングで背景色を黄色に、マウスポインターを外したタイミングで白色に変更するようにしてください。

- - -

```js
const form = document.getElementById('post-form')
form.addEventListener('submit', function(e) {
  e.preventDefault()

  const title = document.getElementById('title')
  const content = document.getElementById('content')

  getDiv = document.getElementById('posts')
  createh2 = document.createElement('h2')
  createP = document.createElement('p')

  createh2.innerHTML = title.value
  createP.innerHTML = content.value

  getDiv.append(createh2, createP)

  title.value = ""
  content.value = ""
})

const posts = document.getElementById('posts')
posts.addEventListener('mouseover', function() {
  posts.style.backgroundColor = 'yellow'
})

posts.addEventListener('mouseleave', function() {
  posts.style.backgroundColor = '#fff';
})
```

## 7. 要素ノードの削除

フォームの投稿が増え、`#posts` の div タブ内に表示される投稿が多くなってきたとします。このとき `#posts` の div タブ内に追加された投稿の数が3つを超えた場合、一番古い投稿を削除してください。なお、4で作成した投稿の表示形式は変更して構いません。

- - -

```js
const form = document.getElementById('post-form')
form.addEventListener('submit', function(e) {
  e.preventDefault()

  const title = document.getElementById('title')
  const content = document.getElementById('content')

  getDiv = document.getElementById('posts')
  createh2 = document.createElement('h2')
  createP = document.createElement('p')

  createh2.innerHTML = title.value
  createP.innerHTML = content.value

  getDiv.append(createh2, createP)

  if (getDiv.children.length > 6) {
    getDiv.removeChild(getDiv.children[0])
    getDiv.removeChild(getDiv.children[0])
  }

  title.value = ""
  content.value = ""
})

const posts = document.getElementById('posts')

posts.addEventListener('mouseover', function() {
  posts.style.backgroundColor = 'yellow'
})

posts.addEventListener('mouseleave', function() {
  posts.style.backgroundColor = '#fff';
})
```
