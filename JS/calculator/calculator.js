// 電卓アプリを作成してください。仕様は以下の通りです。

// - 電卓には、結果を表示するためのディスプレイエリアがあります
// - 電卓には、0～9の数字、四則演算（加算、減算、乗算、除算）、等号、クリアボタンがあります
// - ユーザーが数字ボタンを押すと、その数字が表示エリアに表示されます
// - すでに数字が表示されている場合は、数字ボタンを押すと、その右側に新しい数字が追加されます
// - 番号を入力した後に四則演算ボタンを押すと、番号の右側に四則演算の記号が表示されます
// - 四則演算ボタンを押した後、新しい数値を入力すると、表示エリアに新しい数値が表示されます
// - イコールボタンを押すと、保存されている数値と現在表示されている数値の演算結果を計算し、結果を表示します
// - クリアボタンを押すと、表示領域と保存されている操作や数値がクリアされます

// ディスプレイエリア取得
const displayEle = document.getElementById('display');
// 現在の値
let currentValue = ""

// 電卓計算
function calculator(event) {
  const target = event.target
  displayEle.innerHTML = currentValue

  if (target.id === 'clear'){
    currentValue = ''
    displayEle.innerHTML = ''
  } else if (target.id === 'equals') {
    currentValue = eval(currentValue)
    displayEle.innerHTML = currentValue
  } else if (target.class === 'operator') {
    currentValue += target.innerHTML
    displayEle.innerHTML = currentValue
  }
  else {
    currentValue += target.innerHTML
    displayEle.innerHTML = currentValue
  }
}

// ボタンをクリックしたらイベント実行
const buttonsEle = document.getElementById('buttons')
buttonsEle.addEventListener('click', calculator)
