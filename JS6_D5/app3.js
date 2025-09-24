// HTML 문서에서 클래스가 "magic-artwork"인 첫 번째 요소를 찾아 'magicArtwork' 상수에 저장합니다.
const magicArtwork = document.querySelector(".magic-artwork");

// 'checkForArtwork'라는 이름의 화살표 함수를 정의합니다.
const checkForArtwork = () => {
  // 'magicArtwork' 요소가 document.body의 자손 요소로 포함되어 있는지 확인하고, 그 결과를(true 또는 false) 'containsArtwork' 상수에 저장합니다.
  const containsArtwork = document.body.contains(magicArtwork);

  // 만약 'containsArtwork'가 true라면 (즉, 요소가 존재한다면)
  if (containsArtwork) {
    // "작품은 존재합니다!" 라는 내용의 알림창을 띄웁니다.
    window.alert("작품은 존재합니다!");
  } else {
    // 그렇지 않다면 (요소가 존재하지 않는다면)
    // "작품은 존재하지 않아요..." 라는 내용의 알림창을 띄웁니다.
    window.alert("작품은 존재하지 않아요...");
  }
};

// window.onload 이벤트 핸들러에 'checkForArtwork' 함수를 할당합니다.
// 이렇게 하면 웹 페이지의 모든 콘텐츠(이미지, 스크립트, CSS 등)가 완전히 로드된 후에 'checkForArtwork' 함수가 자동으로 실행됩니다.
window.onload = checkForArtwork;
