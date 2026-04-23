/* =========================================
   지금과일 — script.js
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  initNoticeRolling();
  initHeroSlider();
  initLoginForm();
});

/* =========================================
   1. 공지사항 롤링 배너
   ========================================= */
function initNoticeRolling() {
  const list = document.getElementById('noticeList');
  if (!list) return;

  const items = list.querySelectorAll('.notice-bar__item');
  if (items.length === 0) return;

  let current = 0;
  const itemHeight = 24; // px

  // 초기 위치: 첫 번째 항목 표시
  list.style.transition = 'none';
  list.style.transform = 'translateY(0)';

  function showNext() {
    current = (current + 1) % items.length;

    list.style.transition = 'transform 0.45s ease-in-out';
    list.style.transform = `translateY(-${current * itemHeight}px)`;

    // 마지막 항목 후 처음으로 순환 (무한 롤링)
    if (current === items.length - 1) {
      setTimeout(() => {
        list.style.transition = 'none';
        list.style.transform = 'translateY(0)';
        current = 0;
      }, 3500);
    }
  }

  setInterval(showNext, 3000);
}

/* =========================================
   2. 히어로 슬라이더
   ========================================= */
function initHeroSlider() {
  const track = document.getElementById('heroTrack');
  const dots  = document.querySelectorAll('.hero-dot');
  if (!track || dots.length === 0) return;

  const totalSlides = track.children.length;
  let current = 0;
  let autoTimer = null;

  function goTo(index) {
    current = (index + totalSlides) % totalSlides;
    // track width = 300%, each slide = 100%/3 of track = 33.333...%
    const offset = (100 / totalSlides) * current;
    track.style.transform = `translateX(-${offset}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle('hero-dot--active', i === current);
    });
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => {
      goTo(current + 1);
    }, 4500);
  }

  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
  }

  // 인디케이터 클릭
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.index, 10);
      goTo(idx);
      startAuto(); // 클릭 후 타이머 리셋
    });
  });

  // 스와이프 지원 (터치)
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      goTo(diff > 0 ? current + 1 : current - 1);
      startAuto();
    }
  }, { passive: true });

  // 초기화
  goTo(0);
  startAuto();
}

/* =========================================
   3. 로그인 폼 인터랙션
   ========================================= */
function initLoginForm() {
  // 아이디 저장 체크박스 상태 복원
  const saveIdCheckbox = document.getElementById('saveId');
  const idInput = document.querySelector('input[placeholder="아이디"]');

  if (saveIdCheckbox && idInput) {
    const savedId = localStorage.getItem('jigunfruit_saved_id');
    if (savedId) {
      idInput.value = savedId;
      saveIdCheckbox.checked = true;
    }
  }

  // 로그인 버튼
  const loginBtn = document.querySelector('.btn-primary');
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      const id  = idInput ? idInput.value.trim() : '';
      const pwInput = document.querySelector('input[placeholder="비밀번호"]');
      const pw  = pwInput ? pwInput.value : '';

      if (!id) {
        showAlert('아이디를 입력해주세요.');
        idInput && idInput.focus();
        return;
      }
      if (!pw) {
        showAlert('비밀번호를 입력해주세요.');
        pwInput && pwInput.focus();
        return;
      }

      // 아이디 저장 처리
      if (saveIdCheckbox && saveIdCheckbox.checked) {
        localStorage.setItem('jigunfruit_saved_id', id);
      } else {
        localStorage.removeItem('jigunfruit_saved_id');
      }

      // 실제 로그인 로직은 서버 연동 필요 — 여기서는 알림으로 대체
      showAlert(`"${id}" 님으로 로그인을 시도합니다.\n(서버 연동 후 실제 인증이 진행됩니다.)`);
    });
  }

  // Enter 키로 로그인
  document.querySelectorAll('.input-field').forEach((input) => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') loginBtn && loginBtn.click();
    });
  });

  // 회원가입 버튼
  const registerBtn = document.querySelector('.btn-outline');
  if (registerBtn) {
    registerBtn.addEventListener('click', () => {
      showAlert('회원가입 페이지로 이동합니다.\n(페이지 구현 후 연결 예정)');
    });
  }
}

/* =========================================
   유틸: 간단 알림 (alert 래퍼)
   ========================================= */
function showAlert(message) {
  // 추후 커스텀 모달로 교체 가능
  alert(message);
}
