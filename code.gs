<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>함께걷개 | 유기견 입양 및 보호 센터</title>

  <!-- Pretendard 폰트 -->
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />
  <!-- Swiper.js CSS -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />

  <style>
    :root {
      --primary-yellow: #FFCD00;
      --primary-yellow-hover: #EAB900;
      --bg-ivory: #F6F1E3;
      --white: #FFFFFF;
      --dark-ink: #1A1A1A;
      --text-muted: #59564E;
      --accent-brown: #8B4513;
      --footer-brown: #7A3B10;
      --border-soft: #E5DFD0;
      --radius-lg: 20px;
      --radius-md: 14px;
      --radius-pill: 9999px;
      --shadow-card: 0 6px 18px rgba(26, 26, 26, 0.06);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
      scroll-padding-top: 76px;
    }

    body {
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
      color: var(--dark-ink);
      background-color: var(--bg-ivory);
      line-height: 1.6;
      overflow-x: hidden;
    }

    a {
      text-decoration: none;
      color: inherit;
    }

    ul {
      list-style: none;
    }

    .container {
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 24px;
    }

    /* ================= 강아지 털 질감 경계선 ================= */
    .fur-edge {
      width: 100%;
      overflow: hidden;
      line-height: 0;
      display: block;
      margin-top: -1px;
      margin-bottom: -1px;
    }

    .fur-edge svg {
      display: block;
      width: 100%;
      height: 44px;
    }

    /* ================= 상단 통합 노란색 헤더 ================= */
    header {
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: var(--primary-yellow);
      border-bottom: 1px solid rgba(26, 26, 26, 0.08);
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 76px;
      gap: 20px;
    }

    .logo {
      font-size: 1.45rem;
      font-weight: 900;
      letter-spacing: -0.03em;
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    .logo-mark {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 2.5px solid var(--dark-ink);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 0.95rem;
    }

    .nav-menu {
      display: flex;
      align-items: center;
      gap: 32px;
      font-weight: 700;
      font-size: 0.98rem;
    }

    .nav-menu a {
      position: relative;
      padding: 6px 0;
    }

    .nav-menu a::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 0;
      height: 2.5px;
      background-color: var(--dark-ink);
      transition: width 0.2s ease;
    }

    .nav-menu a:hover::after,
    .nav-menu a.active::after {
      width: 100%;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 26px;
      border-radius: var(--radius-pill);
      font-weight: 800;
      font-size: 0.94rem;
      cursor: pointer;
      border: none;
      transition: transform 0.2s ease, background-color 0.2s ease;
      font-family: inherit;
    }

    .btn:hover {
      transform: translateY(-2px);
    }

    .btn-dark {
      background-color: var(--dark-ink);
      color: var(--white);
    }

    .btn-dark:hover {
      background-color: #333333;
    }

    /* ================= 1. 홈 (노란색 배경 + 중앙 대형 슬라이드) ================= */
    .hero-section {
      background-color: var(--primary-yellow);
      padding: 28px 0 44px;
    }

    .hero-slider-wrapper {
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: 0 14px 32px rgba(26, 26, 26, 0.14);
      background-color: var(--dark-ink);
    }

    .swiper {
      width: 100%;
      height: 500px;
    }

    .swiper-slide {
      position: relative;
      display: flex;
      align-items: center;
      background-size: cover;
      background-position: center;
    }

    .swiper-slide::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgba(26, 26, 26, 0.78) 0%, rgba(26, 26, 26, 0.35) 58%, rgba(26, 26, 26, 0.08) 100%);
    }

    .slide-content {
      position: relative;
      z-index: 2;
      max-width: 580px;
      padding: 0 56px;
      color: var(--white);
    }

    .slide-tag {
      display: inline-block;
      background-color: var(--primary-yellow);
      color: var(--dark-ink);
      font-weight: 800;
      font-size: 0.84rem;
      padding: 5px 14px;
      border-radius: var(--radius-pill);
      margin-bottom: 16px;
    }

    .slide-content h1 {
      font-size: 2.8rem;
      font-weight: 900;
      line-height: 1.24;
      margin-bottom: 16px;
      letter-spacing: -0.025em;
    }

    .slide-content p {
      font-size: 1.08rem;
      color: rgba(255, 255, 255, 0.92);
      margin-bottom: 28px;
      word-break: keep-all;
    }

    .swiper-button-next,
    .swiper-button-prev {
      color: var(--dark-ink);
      background-color: var(--white);
      width: 44px;
      height: 44px;
      border-radius: 50%;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
    }

    .swiper-button-next::after,
    .swiper-button-prev::after {
      font-size: 16px;
      font-weight: 900;
    }

    .swiper-pagination-bullet {
      width: 9px;
      height: 9px;
      background: var(--white);
      opacity: 0.6;
    }

    .swiper-pagination-bullet-active {
      background: var(--primary-yellow);
      opacity: 1;
      width: 26px;
      border-radius: 5px;
    }

    /* ================= 2. 센터소개 (아이보리 배경 + 흰색 퀵 아이콘 탭 카드) ================= */
    .section {
      padding: 64px 0;
    }

    .section-ivory {
      background-color: var(--bg-ivory);
    }

    .section-white {
      background-color: var(--white);
    }

    .quick-icon-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
      margin-bottom: 28px;
    }

    .quick-card-btn {
      background-color: var(--white);
      border: 2px solid transparent;
      border-radius: var(--radius-md);
      padding: 28px 16px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      box-shadow: var(--shadow-card);
      transition: all 0.2s ease;
      font-family: inherit;
    }

    .quick-card-btn:hover {
      transform: translateY(-4px);
      border-color: var(--primary-yellow);
    }

    .quick-card-btn.active {
      border-color: var(--dark-ink);
      box-shadow: 0 8px 20px rgba(26, 26, 26, 0.1);
    }

    .quick-icon-slot {
      width: 76px;
      height: 76px;
      border-radius: 50%;
      background-color: var(--bg-ivory);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      font-size: 0.74rem;
      color: var(--accent-brown);
      font-weight: 700;
      text-align: center;
      padding: 6px;
    }

    .quick-icon-slot img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .quick-card-title {
      font-size: 1rem;
      font-weight: 800;
      color: var(--dark-ink);
    }

    .tab-detail-box {
      display: none;
      background-color: var(--white);
      border-radius: var(--radius-lg);
      padding: 40px;
      box-shadow: var(--shadow-card);
      animation: fadeIn 0.25s ease;
    }

    .tab-detail-box.active {
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 40px;
      align-items: center;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .detail-text h3 {
      font-size: 1.6rem;
      font-weight: 900;
      margin-bottom: 12px;
    }

    .detail-text p {
      color: var(--text-muted);
      margin-bottom: 20px;
      word-break: keep-all;
    }

    .detail-list {
      margin-bottom: 24px;
    }

    .detail-list li {
      position: relative;
      padding-left: 20px;
      margin-bottom: 8px;
      font-weight: 600;
      font-size: 0.96rem;
    }

    .detail-list li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 9px;
      width: 8px;
      height: 8px;
      background-color: var(--primary-yellow);
      border-radius: 50%;
    }

    .detail-visual {
      background-color: var(--bg-ivory);
      border-radius: var(--radius-md);
      height: 260px;
      border: 1.5px dashed #CFC8B8;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 20px;
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    /* ================= 3. 입양안내 (실시간 API 연동 섹션) ================= */
    .adopt-header-row {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 28px;
    }

    .adopt-illust-badge {
      width: 82px;
      height: 82px;
      border-radius: 50%;
      background-color: var(--primary-yellow);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 800;
      text-align: center;
      flex-shrink: 0;
      overflow: hidden;
    }

    .adopt-header-row h2 {
      font-size: 2.15rem;
      font-weight: 900;
      letter-spacing: -0.025em;
    }

    .adopt-header-row p {
      color: var(--text-muted);
      font-size: 0.98rem;
      margin-top: 4px;
    }

    .filter-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 14px;
      margin-bottom: 20px;
    }

    .filter-group {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .filter-chip {
      padding: 10px 20px;
      border-radius: var(--radius-md);
      background-color: var(--white);
      border: 1px solid var(--border-soft);
      font-weight: 700;
      font-size: 0.92rem;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.2s;
    }

    .filter-chip.active,
    .filter-chip:hover {
      background-color: var(--dark-ink);
      color: var(--white);
      border-color: var(--dark-ink);
    }

    .api-status-bar {
      font-size: 0.86rem;
      font-weight: 600;
      color: var(--accent-brown);
      margin-bottom: 18px;
    }

    .dog-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .dog-card {
      background-color: var(--white);
      border-radius: var(--radius-md);
      overflow: hidden;
      box-shadow: var(--shadow-card);
      transition: transform 0.25s ease;
      display: flex;
      flex-direction: column;
    }

    .dog-card:hover {
      transform: translateY(-5px);
    }

    .dog-img-wrap {
      height: 210px;
      position: relative;
      overflow: hidden;
      background-color: #EAE4D3;
    }

    .dog-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .dog-size-tag {
      position: absolute;
      top: 12px;
      left: 12px;
      background-color: var(--primary-yellow);
      color: var(--dark-ink);
      font-size: 0.76rem;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
    }

    .dog-body {
      padding: 18px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .dog-body h3 {
      font-size: 1.15rem;
      font-weight: 900;
      margin-bottom: 6px;
    }

    .dog-meta-line {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-bottom: 14px;
      line-height: 1.5;
      flex: 1;
    }

    .dog-link {
      align-self: flex-start;
      font-size: 0.88rem;
      font-weight: 800;
      color: var(--dark-ink);
      border-bottom: 2px solid var(--primary-yellow);
      padding-bottom: 2px;
      cursor: pointer;
    }

    /* ================= 4. 오시는길 ================= */
    .section-title-center {
      text-align: center;
      margin-bottom: 40px;
    }

    .section-title-center h2 {
      font-size: 2.1rem;
      font-weight: 900;
      margin-bottom: 10px;
    }

    .section-title-center p {
      color: var(--text-muted);
    }

    .location-grid {
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 28px;
    }

    .map-box {
      background-color: var(--bg-ivory);
      border: 1.5px dashed #CFC8B8;
      border-radius: var(--radius-lg);
      min-height: 320px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 28px;
      color: var(--text-muted);
    }

    .info-card {
      background-color: var(--bg-ivory);
      border-radius: var(--radius-lg);
      padding: 34px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 20px;
    }

    .info-row h4 {
      font-size: 0.86rem;
      color: var(--accent-brown);
      font-weight: 800;
      margin-bottom: 4px;
    }

    .info-row p {
      font-size: 1rem;
      font-weight: 800;
    }

    .info-row span {
      display: block;
      font-size: 0.88rem;
      color: var(--text-muted);
      margin-top: 2px;
    }

    /* ================= 5. 문의 (책임 입양 체크리스트 포함) ================= */
    .contact-card {
      max-width: 760px;
      margin: 0 auto;
      background-color: var(--white);
      border-radius: var(--radius-lg);
      padding: 44px;
      box-shadow: var(--shadow-card);
    }

    .check-panel {
      background-color: var(--bg-ivory);
      border-radius: var(--radius-md);
      padding: 20px 24px;
      margin-bottom: 26px;
    }

    .check-panel h4 {
      font-size: 0.98rem;
      font-weight: 900;
      margin-bottom: 12px;
    }

    .check-label {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 0.92rem;
      font-weight: 600;
      margin-bottom: 10px;
      cursor: pointer;
    }

    .check-label:last-child {
      margin-bottom: 0;
    }

    .check-label input {
      width: 17px;
      height: 17px;
      margin-top: 3px;
      accent-color: var(--dark-ink);
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }

    .form-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 16px;
    }

    .form-row .form-field {
      margin-bottom: 0;
    }

    .form-field label {
      font-size: 0.9rem;
      font-weight: 800;
    }

    .form-input {
      padding: 13px 15px;
      border: 1.5px solid var(--border-soft);
      border-radius: 10px;
      font-family: inherit;
      font-size: 0.95rem;
      background-color: #FDFBF7;
    }

    .form-input:focus {
      outline: none;
      border-color: var(--dark-ink);
      background-color: var(--white);
    }

    textarea.form-input {
      min-height: 125px;
      resize: vertical;
    }

    /* ================= 하단 브라운 푸터 ================= */
    footer {
      background-color: var(--footer-brown);
      color: rgba(255, 255, 255, 0.9);
      padding: 40px 0 32px;
    }

    .footer-inner {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 28px;
      padding-bottom: 28px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.18);
    }

    .footer-brand h3 {
      color: var(--primary-yellow);
      font-size: 1.35rem;
      font-weight: 900;
      margin-bottom: 8px;
    }

    .footer-bottom {
      padding-top: 20px;
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.65);
      text-align: center;
    }

    /* ================= 반응형 ================= */
    @media (max-width: 1024px) {
      .dog-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 860px) {
      .header-inner {
        flex-wrap: wrap;
        height: auto;
        padding: 14px 0;
        justify-content: center;
      }
      .nav-menu {
        gap: 18px;
        font-size: 0.92rem;
        flex-wrap: wrap;
        justify-content: center;
      }
      .swiper { height: 400px; }
      .slide-content { padding: 0 28px; }
      .slide-content h1 { font-size: 1.95rem; }
      .quick-icon-grid { grid-template-columns: repeat(2, 1fr); }
      .tab-detail-box.active { grid-template-columns: 1fr; padding: 28px 20px; }
      .location-grid { grid-template-columns: 1fr; }
      .fur-edge svg { height: 28px; }
    }

    @media (max-width: 560px) {
      .dog-grid { grid-template-columns: 1fr; }
      .form-row { grid-template-columns: 1fr; }
      .contact-card { padding: 28px 18px; }
    }
  </style>
</head>
<body>

  <!-- 상단 5단 헤더 -->
  <header>
    <div class="container header-inner">
      <a href="#home" class="logo">
        <span class="logo-mark">W</span>
        함께걷개
      </a>
      <nav class="nav-menu" aria-label="주요 메뉴">
        <a href="#home" class="active">홈</a>
        <a href="#about">센터소개</a>
        <a href="#adopt">입양안내</a>
        <a href="#location">오시는길</a>
        <a href="#contact">문의</a>
      </nav>
    </div>
  </header>

  <!-- 1. 홈 섹션 (중앙 대형 슬라이드) -->
  <section id="home" class="hero-section">
    <div class="container">
      <div class="hero-slider-wrapper">
        <div class="swiper heroSwiper">
          <div class="swiper-wrapper">
            <div class="swiper-slide" style="background-image: url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1400&q=80');">
              <div class="slide-content">
                <span class="slide-tag">분양 대신 책임 입양</span>
                <h1>모든 강아지는 행복한<br>가족을 만날 자격이 있습니다</h1>
                <p>안락사 위기와 열악한 환경에서 버티는 아이들에게 평생 함께할 따뜻한 집을 선물해 주세요.</p>
                <a href="#adopt" class="btn btn-dark">입양 대기 아이들 보기</a>
              </div>
            </div>
            <div class="swiper-slide" style="background-image: url('https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1400&q=80');">
              <div class="slide-content">
                <span class="slide-tag">임시보호 및 교감</span>
                <h1>잠시 머물 수 있는<br>따뜻한 품이 되어주세요</h1>
                <p>평생 가족을 만나기 전까지 가정 환경에 적응할 수 있도록 돕는 임시보호는 아이들에게 큰 용기가 됩니다.</p>
                <a href="#about" class="btn btn-dark">센터 프로그램 보기</a>
              </div>
            </div>
            <div class="swiper-slide" style="background-image: url('https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1400&q=80');">
              <div class="slide-content">
                <span class="slide-tag">관심과 참여</span>
                <h1>작은 관심이 모여<br>유기견의 내일을 바꿉니다</h1>
                <p>당장 입양이 어렵더라도 산책 봉사와 정기 후원을 통해 보호소 아이들의 건강한 내일을 응원할 수 있습니다.</p>
                <a href="#contact" class="btn btn-dark">참여 및 상담 문의</a>
              </div>
            </div>
          </div>
          <div class="swiper-button-next"></div>
          <div class="swiper-button-prev"></div>
          <div class="swiper-pagination"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- 강아지 털 경계선: 노란색 -> 아이보리 -->
  <div class="fur-edge" style="background-color: var(--primary-yellow);" aria-hidden="true">
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
      <path fill="#F6F1E3" d="M0,38 Q12,18 24,36 Q38,24 50,40 Q65,14 82,34 Q96,22 112,38 Q128,16 144,35 Q160,24 176,40 Q192,15 208,34 Q224,22 240,38 Q256,14 272,36 Q288,24 304,39 Q320,16 336,34 Q352,22 368,38 Q384,15 400,35 Q416,25 432,40 Q448,14 464,34 Q480,22 496,38 Q512,16 528,36 Q544,24 560,39 Q576,15 592,34 Q608,22 624,38 Q640,14 656,35 Q672,24 688,40 Q704,16 720,34 Q736,22 752,38 Q768,15 784,36 Q800,24 816,39 Q832,14 848,34 Q864,22 880,38 Q896,16 912,35 Q928,24 944,40 Q960,15 976,34 Q992,22 1008,38 Q1024,14 1040,36 Q1056,24 1072,39 Q1088,16 1104,34 Q1120,22 1136,38 Q1152,15 1168,35 Q1184,24 1200,40 Q1216,14 1232,34 Q1248,22 1264,38 Q1280,16 1296,36 Q1312,24 1328,39 Q1344,15 1360,34 Q1376,22 1392,38 Q1408,18 1424,35 Q1434,26 1440,34 L1440,60 L0,60 Z"></path>
    </svg>
  </div>

  <!-- 2. 센터소개 (일러스트 기반 퀵 아이콘 탭) -->
  <section id="about" class="section section-ivory">
    <div class="container">
      <div class="quick-icon-grid">
        <button class="quick-card-btn active" data-tab="tab1">
          <div class="quick-icon-slot">
            <span>일러스트<br>아이콘 1</span>
          </div>
          <span class="quick-card-title">입양 절차 안내</span>
        </button>

        <button class="quick-card-btn" data-tab="tab2">
          <div class="quick-icon-slot">
            <span>일러스트<br>아이콘 2</span>
          </div>
          <span class="quick-card-title">1:1 교감 및 산책</span>
        </button>

        <button class="quick-card-btn" data-tab="tab3">
          <div class="quick-icon-slot">
            <span>일러스트<br>아이콘 3</span>
          </div>
          <span class="quick-card-title">임시보호 신청</span>
        </button>

        <button class="quick-card-btn" data-tab="tab4">
          <div class="quick-icon-slot">
            <span>일러스트<br>아이콘 4</span>
          </div>
          <span class="quick-card-title">행동 교육 지원</span>
        </button>
      </div>

      <div id="tab1" class="tab-detail-box active">
        <div class="detail-text">
          <h3>신중하고 책임감 있는 입양 절차</h3>
          <p>아이와 가족 모두가 평생 행복할 수 있도록 체계적인 상담과 사전 교감을 거쳐 입양을 진행합니다.</p>
          <ul class="detail-list">
            <li>1단계: 온라인 입양 신청서 작성 및 생활 환경 검토</li>
            <li>2단계: 보호소 방문 및 입양 희망견과의 사전 교감</li>
            <li>3단계: 가정 방문 상담 및 최종 책임 입양 계약 체결</li>
          </ul>
          <a href="#contact" class="btn btn-dark">입양 상담 문의</a>
        </div>
        <div class="detail-visual">
          <strong>교감 일러스트 배치 영역 (예: 교감 1.png)</strong>
          <span style="margin-top: 6px;">준비하신 크레용·수채화 강아지 일러스트를 배치합니다.</span>
        </div>
      </div>

      <div id="tab2" class="tab-detail-box">
        <div class="detail-text">
          <h3>눈을 맞추고 마음을 여는 교감 시간</h3>
          <p>입양을 결정하기 전, 보호소 산책 봉사나 교감 프로그램에 참여해 아이의 성향을 직접 파악할 수 있습니다.</p>
          <ul class="detail-list">
            <li>주말 정기 산책 봉사 프로그램 운영</li>
            <li>전문 훈련사와 함께하는 첫인사 및 간식 급여 체험</li>
            <li>아이별 성격 및 사회화 리포트 제공</li>
          </ul>
          <a href="#contact" class="btn btn-dark">교감 프로그램 예약</a>
        </div>
        <div class="detail-visual">
          <strong>교감 일러스트 배치 영역 (예: 교감2.png - 손 주고 눈맞춤)</strong>
        </div>
      </div>

      <div id="tab3" class="tab-detail-box">
        <div class="detail-text">
          <h3>가정 적응을 돕는 임시보호</h3>
          <p>보호소 생활에 지친 아이들이 가정의 규칙과 배변, 수면 습관을 익힐 수 있도록 2주~2개월간 함께해 주세요.</p>
          <ul class="detail-list">
            <li>사료, 패드 등 기본 양육 용품 센터 전액 지원</li>
            <li>임시보호 기간 중 지정 병원 의료비 지원</li>
            <li>입양 홍보용 사진 및 일상 기록 공유</li>
          </ul>
          <a href="#contact" class="btn btn-dark">임시보호 신청 문의</a>
        </div>
        <div class="detail-visual">
          <strong>교감 일러스트 배치 영역 (예: 교감2.png - 같이 낮잠 자기)</strong>
        </div>
      </div>

      <div id="tab4" class="tab-detail-box">
        <div class="detail-text">
          <h3>입양 후에도 이어지는 행동 교육</h3>
          <p>입양은 끝이 아니라 시작입니다. 분리불안, 짖음 등 초기 적응 과정에서 겪는 어려움을 함께 해결합니다.</p>
          <ul class="detail-list">
            <li>입양 후 3개월간 무료 온라인 행동 상담 제공</li>
            <li>긍정 강화 기반의 산책 및 터그놀이 교육 가이드</li>
            <li>입양 가족 커뮤니티 및 정기 모임 초대</li>
          </ul>
          <a href="#contact" class="btn btn-dark">교육 프로그램 문의</a>
        </div>
        <div class="detail-visual">
          <strong>교감 일러스트 배치 영역 (예: 교감2.png - 터그놀이 하기)</strong>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. 입양안내 (국가동물보호정보시스템 실시간 연동 섹션) -->
  <section id="adopt" class="section section-ivory" style="padding-top: 12px;">
    <div class="container">
      <div class="adopt-header-row">
        <div class="adopt-illust-badge">
          <span>강아지<br>일러스트</span>
        </div>
        <div>
          <h2>가족을 기다리는 아이들</h2>
          <p>국가동물보호정보시스템 데이터를 바탕으로 보호 중인 입양 대기 강아지들을 안내합니다.</p>
        </div>
      </div>

      <div class="filter-toolbar">
        <div class="filter-group">
          <button class="filter-chip active" data-filter="all">전체 보기</button>
          <button class="filter-chip" data-filter="small">소형견 (7kg 이하)</button>
          <button class="filter-chip" data-filter="medium">중형견 (7~15kg)</button>
          <button class="filter-chip" data-filter="large">대형견 (15kg 초과)</button>
        </div>
        <a href="#contact" class="btn btn-dark">입양 상담 신청</a>
      </div>

      <p class="api-status-bar" id="apiStatus">데이터를 불러오는 중입니다...</p>

      <div class="dog-grid" id="dogGrid"></div>
    </div>
  </section>

  <!-- 4. 오시는길 -->
  <section id="location" class="section section-white">
    <div class="container">
      <div class="section-title-center">
        <h2>오시는 길</h2>
        <p>보호소 방문 및 입양 상담은 아이들의 안정을 위해 사전 예약제로 운영됩니다.</p>
      </div>

      <div class="location-grid">
        <div class="map-box">
          <strong>지도 삽입 영역 (카카오맵 / 네이버 지도 iframe)</strong>
          <span style="font-size: 0.88rem; margin-top: 6px;">실제 센터 주소에 맞는 지도 임베드 코드를 배치하는 영역입니다.</span>
        </div>

        <div class="info-card">
          <div class="info-row">
            <h4>주소</h4>
            <p>대구광역시 북구 침산로 000, 함께걷개 센터 1층</p>
            <span>건물 뒤편 방문객 전용 주차장 무료 이용 가능</span>
          </div>
          <div class="info-row">
            <h4>운영 시간</h4>
            <p>화요일 ~ 일요일 10:00 - 18:00</p>
            <span>매주 월요일 및 공휴일 휴무 (점심시간 12:30 - 13:30)</span>
          </div>
          <div class="info-row">
            <h4>대표 전화</h4>
            <p>053-000-0000</p>
            <span>방문 전 반드시 전화 또는 하단 문의 폼으로 예약해 주십시오.</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. 문의 (책임 입양 체크리스트 포함) -->
  <section id="contact" class="section section-ivory">
    <div class="container">
      <div class="section-title-center">
        <h2>책임 입양 및 후원 문의</h2>
        <p>입양은 한 생명의 평생을 책임지는 약속입니다. 아래 항목을 확인하신 후 문의를 남겨주십시오.</p>
      </div>

      <div class="contact-card">
        <form id="contactForm">
          <div class="check-panel">
            <h4>책임 입양 사전 확인 (필수)</h4>
            <label class="check-label">
              <input type="checkbox" required />
              <span>함께 거주하는 모든 가족 구성원이 반려견 입양에 동의했습니다.</span>
            </label>
            <label class="check-label">
              <input type="checkbox" required />
              <span>반려견의 평균 수명(15년 이상) 동안 지속적인 돌봄과 의료비 부담이 가능합니다.</span>
            </label>
            <label class="check-label">
              <input type="checkbox" required />
              <span>중성화 수술, 내장형 동물등록 및 입양 후 사후 공유에 동의합니다.</span>
            </label>
          </div>

          <div class="form-row">
            <div class="form-field">
              <label for="userName">이름</label>
              <input type="text" id="userName" class="form-input" placeholder="성함을 입력해 주세요" required />
            </div>
            <div class="form-field">
              <label for="userPhone">연락처 또는 이메일</label>
              <input type="text" id="userPhone" class="form-input" placeholder="010-0000-0000" required />
            </div>
          </div>

          <div class="form-field">
            <label for="inquiryType">문의 유형</label>
            <select id="inquiryType" class="form-input">
              <option value="입양 상담">책임 입양 상담 신청</option>
              <option value="임시보호">임시보호 신청</option>
              <option value="후원 및 봉사">정기 후원 및 산책 봉사 문의</option>
              <option value="기타">기타 문의</option>
            </select>
          </div>

          <div class="form-field">
            <label for="userMessage">문의 내용</label>
            <textarea id="userMessage" class="form-input" placeholder="관심 있는 아이의 공고번호·품종, 거주 환경, 방문 희망 일정 등을 적어주시면 빠른 안내가 가능합니다." required></textarea>
          </div>

          <button type="submit" class="btn btn-dark" style="width: 100%; padding: 15px;">문의 접수하기</button>
        </form>
      </div>
    </div>
  </section>

  <!-- 강아지 털 경계선: 아이보리 -> 브라운 푸터 -->
  <div class="fur-edge" style="background-color: var(--bg-ivory);" aria-hidden="true">
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
      <path fill="#7A3B10" d="M0,38 Q12,18 24,36 Q38,24 50,40 Q65,14 82,34 Q96,22 112,38 Q128,16 144,35 Q160,24 176,40 Q192,15 208,34 Q224,22 240,38 Q256,14 272,36 Q288,24 304,39 Q320,16 336,34 Q352,22 368,38 Q384,15 400,35 Q416,25 432,40 Q448,14 464,34 Q480,22 496,38 Q512,16 528,36 Q544,24 560,39 Q576,15 592,34 Q608,22 624,38 Q640,14 656,35 Q672,24 688,40 Q704,16 720,34 Q736,22 752,38 Q768,15 784,36 Q800,24 816,39 Q832,14 848,34 Q864,22 880,38 Q896,16 912,35 Q928,24 944,40 Q960,15 976,34 Q992,22 1008,38 Q1024,14 1040,36 Q1056,24 1072,39 Q1088,16 1104,34 Q1120,22 1136,38 Q1152,15 1168,35 Q1184,24 1200,40 Q1216,14 1232,34 Q1248,22 1264,38 Q1280,16 1296,36 Q1312,24 1328,39 Q1344,15 1360,34 Q1376,22 1392,38 Q1408,18 1424,35 Q1434,26 1440,34 L1440,60 L0,60 Z"></path>
    </svg>
  </div>

  <!-- 푸터 -->
  <footer>
    <div class="container">
      <div class="footer-inner">
        <div class="footer-brand">
          <h3>함께걷개 유기견 보호센터</h3>
          <p>모든 강아지가 안전하고 행복한 가정에서 살아갈 수 있는 세상을 만듭니다.</p>
        </div>
        <div>
          <p><strong>운영 시간</strong>: 화~일 10:00 - 18:00 (사전 예약제)</p>
          <p><strong>문의 전화</strong>: 053-000-0000</p>
          <p><strong>이메일</strong>: contact@withdogs.org</p>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; 2026 함께걷개. All rights reserved.
      </div>
    </div>
  </footer>

  <!-- Swiper.js JS -->
  <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
  <script>
    // ================= 1. 중앙 대형 슬라이드 =================
    const heroSwiper = new Swiper('.heroSwiper', {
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

    // ================= 2. 센터소개 퀵 아이콘 탭 전환 =================
    const quickBtns = document.querySelectorAll('.quick-card-btn');
    const detailBoxes = document.querySelectorAll('.tab-detail-box');

    quickBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');
        quickBtns.forEach(b => b.classList.remove('active'));
        detailBoxes.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(targetId).classList.add('active');
      });
    });

    // ================= 3. 국가동물보호정보시스템 실시간 API 연동 =================
    // 배포 완료 창에서 복사한 웹 앱 URL(https://script.google.com/macros/s/.../exec)을 아래에 입력하십시오.
    const PROXY_URL = 'https://script.google.com/macros/s/AKfycbxlodEjD6_LDwAtpC6YcpAXMXIrPId-xi1G9Lb38a33JW52IcX7QkXWaeOgzIo7sBl-Zw/exec';

    const dogGrid = document.getElementById('dogGrid');
    const apiStatus = document.getElementById('apiStatus');
    const filterChips = document.querySelectorAll('.filter-chip');
    let allDogsData = [];

    const FALLBACK_DOGS = [
      {
        desertionNo: 'SAMPLE-001',
        kindFullNm: '[개] 믹스견',
        careNm: '대구 보호소 (샘플)',
        sexCd: 'M',
        age: '2024(년생)',
        weight: '4.8(Kg)',
        popfile1: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80'
      },
      {
        desertionNo: 'SAMPLE-002',
        kindFullNm: '[개] 진도 믹스',
        careNm: '대구 보호소 (샘플)',
        sexCd: 'F',
        age: '2023(년생)',
        weight: '11.0(Kg)',
        popfile1: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80'
      }
    ];

    function classifySize(weightStr) {
      const match = String(weightStr || '').match(/[\d.]+/);
      const kg = match ? parseFloat(match[0]) : 0;
      if (kg <= 7) return { code: 'small', label: '소형견' };
      if (kg <= 15) return { code: 'medium', label: '중형견' };
      return { code: 'large', label: '대형견' };
    }

    function formatSex(sexCd) {
      if (sexCd === 'M') return '남아';
      if (sexCd === 'F') return '여아';
      return '성별미상';
    }

    window.selectDogForInquiry = function (noticeNo, breed, careNm) {
      const msgBox = document.getElementById('userMessage');
      const typeSelect = document.getElementById('inquiryType');
      typeSelect.value = '입양 상담';
      msgBox.value = `[입양 문의 대상]\n- 공고번호: ${noticeNo}\n- 품종: ${breed}\n- 보호소: ${careNm}\n\n방문 희망 일정 및 문의 내용:\n`;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      msgBox.focus();
    };

    function renderDogs(filterValue = 'all') {
      const filtered = allDogsData.filter(dog => {
        if (filterValue === 'all') return true;
        return classifySize(dog.weight).code === filterValue;
      });

      if (filtered.length === 0) {
        dogGrid.innerHTML = `
          <p style="grid-column: 1 / -1; text-align: center; padding: 40px 0; color: #59564E;">
            해당 조건에 맞는 입양 대기 강아지가 현재 없습니다.
          </p>`;
        return;
      }

      dogGrid.innerHTML = filtered.map(dog => {
        const sizeInfo = classifySize(dog.weight);
        const rawBreed = dog.kindFullNm || dog.kindNm || '믹스견';
        const breed = rawBreed.replace('[개] ', '');
        const careNm = dog.careNm || '보호소 정보 없음';
        const noticeNo = dog.noticeNo || dog.desertionNo || '번호 미상';
        const specialMark = dog.specialMark ? ` · ${dog.specialMark}` : '';
        const rawImg = dog.popfile1 || dog.popfile || '';
        const imgUrl = rawImg.replace(/^http:\/\//i, 'https://');

        return `
          <article class="dog-card" data-size="${sizeInfo.code}">
            <div class="dog-img-wrap">
              <span class="dog-size-tag">${sizeInfo.label}</span>
              <img src="${imgUrl}" alt="${breed}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80'">
            </div>
            <div class="dog-body">
              <h3>${breed}</h3>
              <p class="dog-meta-line">
                ${careNm}<br>
                ${formatSex(dog.sexCd)} · ${dog.age || '나이 미상'} · ${dog.weight || '체중 미상'}${specialMark}
              </p>
              <a class="dog-link" onclick="selectDogForInquiry('${noticeNo}', '${breed}', '${careNm}')">입양 문의하기</a>
            </div>
          </article>
        `;
      }).join('');
    }

    async function loadAdoptableDogs() {
      if (!PROXY_URL || PROXY_URL === 'https://script.google.com/macros/s/AKfycbxlodEjD6_LDwAtpC6YcpAXMXIrPId-xi1G9Lb38a33JW52IcX7QkXWaeOgzIo7sBl-Zw/exec') {
        allDogsData = FALLBACK_DOGS;
        apiStatus.textContent = '현재 샘플 데이터가 표시 중입니다. PROXY_URL에 웹 앱 주소를 입력하면 실시간 데이터가 연동됩니다.';
        renderDogs('all');
        return;
      }

      try {
        const response = await fetch(PROXY_URL);
        const data = await response.json();
        const items = data?.response?.body?.items?.item;

        if (!items) {
          throw new Error('반환된 동물 데이터가 없습니다.');
        }

        allDogsData = Array.isArray(items) ? items : [items];
        apiStatus.textContent = `국가동물보호정보시스템 실시간 연동 완료 (총 ${allDogsData.length}마리 조회)`;
        renderDogs('all');
      } catch (error) {
        console.error('API 연동 오류:', error);
        allDogsData = FALLBACK_DOGS;
        apiStatus.textContent = '실시간 데이터 연결에 실패하여 샘플 데이터를 표시합니다.';
        renderDogs('all');
      }
    }

    filterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        renderDogs(chip.getAttribute('data-filter'));
      });
    });

    loadAdoptableDogs();

    // ================= 4. 스크롤 위치 기반 상단 탭 활성화 =================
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

    // ================= 5. 문의 폼 제출 =================
    document.getElementById('contactForm').addEventListener('submit', function (e) {
      e.preventDefault();
      alert('책임 입양 및 상담 문의가 정상적으로 접수되었습니다. 확인 후 연락드리겠습니다.');
      this.reset();
    });
  </script>
</body>
</html>