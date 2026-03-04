// タスク作成イベント
function addTasks(event) {
  event.preventDefault();

  // submitの取得
  const todo = document.getElementById('todo-input')

  // 必要な要素の作成
  const addTodoLi = document.createElement('li')
  const addTodoCheckbox = document.createElement('input')
  addTodoCheckbox.type = 'checkbox'
  const addTodoSpan = document.createElement('span')
  const deleteBtn = document.createElement('button')

  // 値を格納
  addTodoLi.classList.add("todo-item")
  addTodoSpan.innerHTML = todo.value
  deleteBtn.classList.add("delete-button")
  deleteBtn.innerHTML = "削除"

  // チェックボックス
  addTodoCheckbox.addEventListener('change', function() {
    if (addTodoCheckbox.checked) {
      addTodoSpan.style.textDecoration = 'line-through';
    } else {
      addTodoSpan.style.textDecoration = 'none';
    }
  });

  // 削除
  deleteBtn.addEventListener('click', function() {
    addTodoLi.remove()
  });

  addTodoLi.append(addTodoCheckbox, addTodoSpan, deleteBtn)
  // 追加したタスクリスト
  const tasks = document.getElementById('todo-list')

  // ulへ追加する
  tasks.append(addTodoLi)

  todo.value = ""
}

// form取得
const form = document.querySelector('form')

// イベント実行
form.addEventListener("submit", addTasks)
