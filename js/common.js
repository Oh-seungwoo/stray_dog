document.addEventListener('DOMContentLoaded', () => {
  // 1. 모바일 햄버거(☰) 메뉴 토글
  const toggleBtn = document.getElementById('menuToggleBtn');
  const navMenu = document.getElementById('navMenu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
      toggleBtn.textContent = isOpen ? '✕' : '☰';
    });

    // 메뉴 항목 클릭 시 모바일 메뉴 닫기
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = '☰';
      });
    });
  }

  // 2. 중앙 대형 히어로 슬라이드 (Swiper)
  if (document.querySelector('.heroSwiper') && typeof Swiper !== 'undefined') {
    new Swiper('.heroSwiper', {
      loop: true,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });
  }

  // 3. 센터소개 4개 퀵 아이콘 탭 전환
  const quickBtns = document.querySelectorAll('.quick-card-btn');
  const detailBoxes = document.querySelectorAll('.tab-detail-box');

  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      quickBtns.forEach(b => b.classList.remove('active'));
      detailBoxes.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const targetBox = document.getElementById(targetId);
      if (targetBox) targetBox.classList.add('active');
    });
  });

  // 4. 스크롤 위치 기반 상단 탭 자동 활성화
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');

  window.addEventListener('scroll', () => {
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 130;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active');
      }
    });
  });
});
