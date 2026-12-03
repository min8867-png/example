const DUTIES = [
  {
    id: 'food-1',
    category: 'food',
    categoryLabel: '식품 안전',
    title: '식품·수입식품 안전관리 및 HACCP',
    summary: '생산부터 소비까지 전 단계 위해요소를 차단하고, 수입식품 통관 검사를 철저히 수행합니다.',
    points: ['식품안전관리인증기준(HACCP) 인증·사후관리', '수입식품 24시간 통관 검사 및 해외직구 안전성 검사', '어린이 급식관리지원센터 및 식중독 예방 관리'],
    detail: '식약처는 국민이 매일 섭취하는 식품의 안전을 확보하기 위해 원료 단계부터 제조·유통·소비까지 전 주기를 관리합니다. 특히 위해우려 수입식품에 대해서는 정밀검사를 강화하고, 집단급식소 식중독 예방 컨설팅을 상시 운영합니다.'
  },
  {
    id: 'drug-1',
    category: 'drug',
    categoryLabel: '의약품·바이오',
    title: '의약품·백신 허가 및 품질관리',
    summary: '신약·백신·바이오의약품의 안전성과 유효성을 과학적으로 심사하고 국가출하승인을 수행합니다.',
    points: ['혁신 신약·희귀의약품 신속심사(GIFT)', '백신·혈액제제 국가출하승인', '시판 후 이상사례 모니터링 및 부작용 피해구제'],
    detail: '국민의 생명과 직결되는 의약품과 바이오의약품이 안전하고 신속하게 공급될 수 있도록 글로벌 수준의 심사 체계를 운영합니다. 허가 이후에도 이상사례를 실시간으로 추적하여 안전성 서한을 배포합니다.'
  },
  {
    id: 'device-1',
    category: 'device',
    categoryLabel: '의료기기',
    title: '첨단·디지털 의료기기 인허가',
    summary: 'AI 기반 진단보조 소프트웨어, 디지털치료기기 등 미래형 의료기기의 안전과 혁신을 지원합니다.',
    points: ['디지털의료제품법 기반 맞춤형 규제', '체외진단의료기기 성능·품질 검증', '의료기기 부작용·회수 정보 공개'],
    detail: '인공지능(AI), 빅데이터 등 첨단 기술이 융합된 디지털 의료기기가 안전하게 시장에 진입할 수 있도록 맞춤형 심사 기준을 마련하고, 사용 중 발생하는 위해정보를 신속히 관리합니다.'
  },
  {
    id: 'cosmetic-1',
    category: 'cosmetic',
    categoryLabel: '화장품·위생',
    title: '화장품 및 생활밀착형 위생용품 관리',
    summary: '기능성 화장품 심사와 위해성분 차단, 위생용품(세척제·일회용품 등) 기준·규격을 관리합니다.',
    points: ['화장품 원료 안전성 평가 및 표시·광고 점검', '기능성 화장품(미백·주름개선·자외선차단) 심사', '어린이·여성용 위생용품 중점 수거·검사'],
    detail: '피부에 직접 닿는 화장품과 일상에서 자주 사용하는 위생용품의 안전 기준을 엄격히 적용합니다. 허위·과대광고 모니터링을 통해 소비자 피해를 예방합니다.'
  },
  {
    id: 'narcotics-1',
    category: 'narcotics',
    categoryLabel: '마약류 관리',
    title: '마약류 통합관리 및 오남용 예방',
    summary: '의료용 마약류의 취급 전 과정을 추적 관리하고, 청소년·대국민 마약 예방 교육을 강화합니다.',
    points: ['마약류 통합관리시스템(NIMS) 상시 모니터링', '프로포폴·펜타닐 등 의료용 마약류 오남용 처방 점검', '마약류 중독 예방 교육 및 재활 연계'],
    detail: '의료용 마약류가 불법 유출되거나 오남용되지 않도록 제조·수입·유통·처방 전 과정을 전산으로 추적합니다. 또한 관계 부처와 협력하여 마약류 예방 및 사회 재활을 지원합니다.'
  },
  {
    id: 'food-2',
    category: 'food',
    categoryLabel: '식품 안전',
    title: '소비기한 표시제 및 영양표시 관리',
    summary: '식품의 합리적 소비를 돕는 소비기한 표시제 정착과 나트륨·당류 저감 정책을 추진합니다.',
    points: ['유통기한에서 소비기한으로 전환 정착', '영양성분·알레르기 유발물질 표시 점검', '건강기능식품 기능성 원료 재평가'],
    detail: '소비자가 식품의 안전한 섭취 가능 기한을 명확히 알 수 있도록 소비기한 제도를 운영하며, 건강기능식품의 기능성과 안전성을 주기적으로 재평가합니다.'
  }
];

const ALERTS = [
  {
    id: 'alert-1',
    category: '식품',
    title: '[회수] 일부 수입 가공식품 알레르기 유발물질(땅콩) 미표시 회수 조치',
    date: '2026-12-02',
    detail: '해당 제품은 알레르기 유발물질인 땅콩 성분이 함유되어 있음에도 제품 포장에 표시되지 않아 판매 중단 및 회수 조치 중입니다. 해당 제품을 보유한 소비자는 섭취를 중단하고 구입처에 반품하시기 바랍니다.'
  },
  {
    id: 'alert-2',
    category: '의약품',
    title: '[안전성 서한] 특정 혈압강하제 일부 제조번호 자발적 회수 안내',
    date: '2026-11-29',
    detail: '품질 점검 과정에서 일부 제조번호 제품의 불순물 기준치 초과 가능성이 확인되어 제약사에서 자발적 회수를 진행합니다. 복용 중인 환자는 임의로 복용을 중단하지 마시고 담당 의사·약사와 상담하세요.'
  },
  {
    id: 'alert-3',
    category: '의료기기',
    title: '[안전정보] 가정용 혈당측정기 시험지 보관 온도 준수 당부',
    date: '2026-11-25',
    detail: '고온다습한 환경에 시험지를 보관할 경우 측정 오차가 발생할 수 있으므로, 직사광선을 피하고 적정 실온에 보관하여 사용하시기 바랍니다.'
  }
];

const dutyGrid = document.getElementById('dutyGrid');
const alertList = document.getElementById('alertList');
const modal = document.getElementById('detailModal');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalMeta = document.getElementById('modalMeta');

let currentCategory = 'all';
let currentSearch = '';
let currentAlertFilter = 'all';

function renderDuties() {
  const filtered = DUTIES.filter((item) => {
    const matchCat = currentCategory === 'all' || item.category === currentCategory;
    const keyword = currentSearch.trim().toLowerCase();
    const matchSearch =
      !keyword ||
      item.title.toLowerCase().includes(keyword) ||
      item.summary.toLowerCase().includes(keyword) ||
      item.categoryLabel.toLowerCase().includes(keyword);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    dutyGrid.innerHTML = `<p style="grid-column:1/-1;color:#4a5568;">검색 조건에 맞는 업무 정보가 없습니다.</p>`;
    return;
  }

  dutyGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="duty-card">
        <div>
          <span class="duty-cat">${item.categoryLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
          <ul class="duty-points">
            ${item.points.map((pt) => `<li>${pt}</li>`).join('')}
          </ul>
        </div>
        <button class="duty-more" type="button" data-duty-id="${item.id}">자세히 보기 →</button>
      </article>
    `
    )
    .join('');
}

function renderAlerts() {
  const filtered = ALERTS.filter(
    (a) => currentAlertFilter === 'all' || a.category === currentAlertFilter
  );

  alertList.innerHTML = filtered
    .map(
      (a) => `
      <div class="alert-item" role="button" tabindex="0" data-alert-id="${a.id}">
        <div class="alert-left">
          <span class="alert-badge">${a.category}</span>
          <span class="alert-title">${a.title}</span>
        </div>
        <span class="alert-date">${a.date}</span>
      </div>
    `
    )
    .join('');
}

function openModal({ tag, title, body, meta }) {
  modalTag.textContent = tag;
  modalTitle.textContent = title;
  modalBody.textContent = body;
  modalMeta.textContent = meta;
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    currentCategory = btn.dataset.category;
    renderDuties();
  });
});

document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    currentAlertFilter = chip.dataset.alertFilter;
    renderAlerts();
  });
});

dutyGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-duty-id]');
  if (!btn) return;
  const item = DUTIES.find((d) => d.id === btn.dataset.dutyId);
  if (item) {
    openModal({
      tag: item.categoryLabel,
      title: item.title,
      body: item.detail,
      meta: '문의: 식품의약품안전처 종합상담센터 (1577-1255)'
    });
  }
});

alertList.addEventListener('click', (e) => {
  const row = e.target.closest('[data-alert-id]');
  if (!row) return;
  const item = ALERTS.find((a) => a.id === row.dataset.alertId);
  if (item) {
    openModal({
      tag: `${item.category} 안전정보`,
      title: item.title,
      body: item.detail,
      meta: `게시일: ${item.date} | 부정·불량식품 신고: 1399`
    });
  }
});

document.getElementById('searchBtn').addEventListener('click', () => {
  currentSearch = document.getElementById('globalSearch').value;
  renderDuties();
  document.getElementById('duties').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('globalSearch').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    currentSearch = e.target.value;
    renderDuties();
    document.getElementById('duties').scrollIntoView({ behavior: 'smooth' });
  }
});

document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.querySelector('.faq-icon').textContent = isOpen ? '−' : '+';
  });
});

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalBackdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

renderDuties();
renderAlerts();
