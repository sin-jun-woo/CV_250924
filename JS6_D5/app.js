// --- 데이터 정의 ---
// 웹 페이지에 표시할 메뉴 항목들을 문자열 배열로 정의합니다.
const menuItems = ["짜장면", "짬뽕", "탕수육", "볶음밥", "깐풍기", "양장피"];

// --- DOM 요소 선택 ---
// HTML 문서에서 id가 "menu-list"인 요소를 찾아 'menuList' 상수에 저장합니다.
// 이 요소는 <li>들이 추가될 부모 컨테이너(아마도 <ul> 태그)입니다.
const menuList = document.getElementById("menuList");

// --- 메뉴 항목 동적 생성 및 추가 ---
// menuItems 배열의 각 항목에 대해 반복 작업을 수행합니다.
// forEach 메서드는 배열의 모든 요소를 순회하며, 각 요소에 대해 콜백 함수를 실행합니다.
menuItems.forEach((item) => {
  // 1. 새로운 <li> 요소를 동적으로 생성합니다.
  const menuItem = document.createElement("li");
  // 2. 생성된 <li> 요소의 텍스트 내용(textContent)을 현재 배열 항목(item)의 값으로 설정합니다.
  // 예: "짜장면", "짬뽕" 등
  menuItem.textContent = item;
  // 3. 완성된 <li> 요소(menuItem)를 이전에 찾아둔 부모 요소(menuList)의 자식으로 추가합니다.
  // 이 과정을 통해 웹 페이지에 메뉴 항목이 하나씩 보이게 됩니다.
  menuList.appendChild(menuItem);
});
