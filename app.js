// ② 서비스 워커 등록 : 이 한 줄이 있어야 오프라인에서도 열린다
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log('서비스 워커 등록 완료'));
}

// ③ 온라인/오프라인 상태 표시
const statusEl = document.getElementById('status');
function showStatus() {
  if (navigator.onLine) {
    statusEl.textContent = '온라인';
    statusEl.className = '';
  } else {
    statusEl.textContent = '오프라인';
    statusEl.className = 'offline';
  }
}
window.addEventListener('online', showStatus);
window.addEventListener('offline', showStatus);
showStatus();

// ④ 메모는 휴대폰 안(localStorage)에 저장 : 인터넷이 없어도 저장된다
const input = document.getElementById('memoInput');
const list = document.getElementById('memoList');
let memos = JSON.parse(localStorage.getItem('memos') || '[]');

function save() {
  localStorage.setItem('memos', JSON.stringify(memos));
}

function draw() {
  list.innerHTML = '';
  memos.forEach((text, i) => {
    const li = document.createElement('li');
    li.textContent = text;
    const del = document.createElement('button');
    del.textContent = '삭제';
    del.onclick = () => { memos.splice(i, 1); save(); draw(); };
    li.appendChild(del);
    list.appendChild(li);
  });
}

document.getElementById('addBtn').onclick = () => {
  const text = input.value.trim();
  if (text === '') return;
  memos.push(text);
  input.value = '';
  save();
  draw();
};

draw();
