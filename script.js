function showTemplate() {
  const selected = document.getElementById('categorySelector').value;
  const container = document.getElementById('templateContainer');

  if (selected === 'meeting') {
    container.innerHTML = `
      <div class="box meeting">
        <h2>📝 회의록</h2>
        <p>- 날짜: </p>
        <p>- 참석자: </p>
        <p>- 내용: </p>
      </div>
    `;
  } else if (selected === 'worklog') {
    container.innerHTML = `
      <div class="box worklog">
        <h2>📋 업무일지</h2>
        <ul>
          <li>오늘 한 일</li>
          <li>문제점</li>
          <li>내일 계획</li>
        </ul>
      </div>
    `;
  }
}