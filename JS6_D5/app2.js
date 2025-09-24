// HTML 문서에서 id가 "itemList"인 요소(<ul> 태그)를 찾아 'list' 상수에 저장합니다.
const list = document.getElementById("itemList");
// HTML 문서에서 id가 "addItemButton"인 요소(<button> 태그)를 찾아 'addButton' 상수에 저장합니다.
const addButton = document.getElementById("addItemButton");

// 'addItem'이라는 이름의 화살표 함수를 정의합니다. 이 함수는 새 목록 항목을 추가하는 역할을 합니다.
const addItem = () => {
  // 새로운 <li> HTML 요소를 동적으로 생성하여 'newItem' 상수에 저장합니다.
  const newItem = document.createElement("li");
  // 현재 'list'(<ul>) 안에 있는 모든 <li> 요소의 개수를 세고, 그 값에 1을 더하여 새 손님의 번호를 계산합니다.
  const itemCount = list.getElementsByTagName("li").length + 1;
  // 새로 생성된 <li> 요소의 텍스트 내용을 "손님"과 위에서 계산한 번호를 합친 문자열로 설정합니다. (예: "손님1")
  newItem.textContent = "손님" + itemCount;
  // 완성된 <li> 요소(newItem)를 'list'(<ul>)의 자식 요소로 추가하여 화면에 표시합니다.
  list.appendChild(newItem);
};

// 'addButton'에 'click' 이벤트 리스너를 추가합니다.
// 버튼이 클릭될 때마다 위에서 정의한 'addItem' 함수가 실행됩니다.
addButton.addEventListener("click", addItem);
