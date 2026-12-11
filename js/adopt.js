const PROXY_URL = 'https://script.google.com/macros/s/AKfycbxlodEjD6_LDwAtpC6YcpAXMXIrPId-xi1G9Lb38a33JW52IcX7QkXWaeOgzIo7sBl-Zw/exec';

const dogGrid = document.getElementById('dogGrid');
const apiStatus = document.getElementById('apiStatus');
const filterChips = document.querySelectorAll('.filter-chip');
let allDogsData = [];

const FALLBACK_DOGS = [
  {
    desertionNo: 'SAMPLE-001',
    kindFullNm: '[개] 믹스견',
    careNm: '한국유기동물복지협회 (샘플)',
    sexCd: 'M',
    age: '2024(년생)',
    weight: '4.8(Kg)',
    popfile1: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80'
  },
  {
    desertionNo: 'SAMPLE-002',
    kindFullNm: '[개] 진도 믹스',
    careNm: '한국유기동물복지협회 (샘플)',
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
  const contactSection = document.getElementById('contact');

  if (typeSelect) typeSelect.value = '입양 상담';
  if (msgBox) {
    msgBox.value = `[입양 문의 대상]\n- 공고번호: ${noticeNo}\n- 품종: ${breed}\n- 보호소: ${careNm}\n\n방문 희망 일정 및 문의 내용:\n`;
  }
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
  if (msgBox) msgBox.focus();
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
          <img src="${imgUrl}" alt="입양 대기 강아지 ${breed}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80'" />
        </div>
        <div class="dog-body">
          <h3>${breed}</h3>
          <p class="dog-meta-line">
            ${careNm}<br>
            ${formatSex(dog.sexCd)} · ${dog.age || '나이 미상'} · ${dog.weight || '체중 미상'}${specialMark}
          </p>
          <a href="#contact" class="dog-link" onclick="selectDogForInquiry('${noticeNo}', '${breed}', '${careNm}'); return false;">입양 문의하기</a>
        </div>
      </article>
    `;
  }).join('');
}

async function loadAdoptableDogs() {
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
