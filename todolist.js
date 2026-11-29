const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 「追加」ボタンを押したときの処理
addBtn.addEventListener('click', addTodo);

// Enterキーでも追加できるようにする
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});

function addTodo() {
  const text = input.value.trim();
  if (text === '') return; // 空欄なら何もしない

  // リストの項目(li)を作成
  const li = document.createElement('li');

  // タスクの文字部分
  const span = document.createElement('span');
  span.textContent = text;
  // 文字をクリックしたら完了状態（取り消し線）を切り替え
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // 削除ボタン
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '削除';
  deleteBtn.className = 'delete-btn';
  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  // 画面に追加して入力欄を空にする
  li.appendChild(span);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);
  input.value = '';
}