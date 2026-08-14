// =====================================================
// 세계 무역 시뮬레이션 - app.js (무역 필요성 체험 버전)
// =====================================================

// ─── 원자재(자원) 정의 ───
const RESOURCES = {
    oil:    { name:"원유",   emoji:"🛢️", desc:"공장 에너지와 플라스틱 원료" },
    iron:   { name:"철광석", emoji:"⛏️", desc:"철강·기계·자동차 핵심 재료" },
    corn:   { name:"식량",   emoji:"🌾", desc:"국민 생활과 식품 산업 기반" },
    silicon:{ name:"규소",   emoji:"💎", desc:"반도체·유리 핵심 원료" },
    coal:   { name:"석탄",   emoji:"🪨", desc:"발전소와 제철 공정 원료" },
    rubber: { name:"천연고무",emoji:"🌳", desc:"타이어·공업용 부품 원료" },
};

// ─── 완제품(상품) 정의 ─ 원자재 조합 필요 ───
const GOODS = {
    semiconductor: {
        name:"반도체", emoji:"💡",
        requires: { silicon:2, oil:1 },
        basePrice:350, desc:"스마트폰·컴퓨터의 핵심 부품"
    },
    car: {
        name:"자동차", emoji:"🚗",
        requires: { iron:3, oil:2, rubber:1 },
        basePrice:280, desc:"철강과 원유로 만드는 이동 수단"
    },
    airplane: {
        name:"항공기", emoji:"✈️",
        requires: { iron:4, oil:2 },
        basePrice:500, desc:"철강과 정밀 기술로 제작"
    },
    electronics: {
        name:"전자제품", emoji:"📱",
        requires: { silicon:1, iron:1, oil:1 },
        basePrice:200, desc:"칩과 금속으로 만드는 디지털 기기"
    },
    steel: {
        name:"철강",  emoji:"🔩",
        requires: { iron:2, coal:1 },
        basePrice:130, desc:"건설·자동차·조선 필수 소재"
    },
    food_product: {
        name:"가공식품", emoji:"🍱",
        requires: { corn:3, oil:1 },
        basePrice:90, desc:"식량을 가공해 만드는 수출 상품"
    },
    ship: {
        name:"선박",  emoji:"🚢",
        requires: { iron:5, oil:2, coal:1 },
        basePrice:600, desc:"대형 철강 구조물 고가 수출품"
    },
    chemical: {
        name:"화학제품",emoji:"⚗️",
        requires: { oil:3, coal:1 },
        basePrice:160, desc:"석유 정제로 만드는 산업 소재"
    },
};

// ─── 국가 데이터 (보유 원자재 + 생산 능력 명시) ───
const COUNTRIES = {
    korea: {
        name:"대한민국", flag:"🇰🇷",
        desc:"반도체·조선 기술 강국이지만 원유와 철광석은 거의 나지 않아요.",
        story:"💡 우리나라는 세계 최고의 반도체 기술을 갖고 있어요. 하지만 반도체를 만들려면 규소와 원유가 필요한데, 국내에는 이 자원이 없어요. 사우디에서 원유를, 호주에서 규소 원료를 수입해야 반도체와 선박을 생산할 수 있어요!",
        // 보유 원자재 (각 턴 자연 생산량)
        produces: { silicon:1, corn:1 },
        startInventory: { silicon:2, corn:2, oil:0, iron:0, coal:0, rubber:0 },
        // 생산 가능한 완제품
        canMake: ["semiconductor","ship","electronics"],
        // 부족한 것(수입 필요)
        needs: ["oil","iron","coal","rubber"],
        money: 1000, color:"#8b5cf6",
        productionTip:"💬 원유(사우디·브라질)와 철광석(호주·브라질)을 수입해야 반도체·선박을 만들 수 있어요!"
    },
    usa: {
        name:"미국", flag:"🇺🇸",
        desc:"풍부한 식량과 기술력을 갖췄지만 일부 제조 원료는 수입해요.",
        story:"🌽 미국은 광활한 농지에서 식량과 옥수수를 대량 생산해요. 하지만 고급 자동차와 항공기를 만들려면 철광석과 천연고무가 필요해요. 이 원료를 호주·브라질에서 수입해 항공기를 만들어 수출해요!",
        produces: { corn:3, oil:2, silicon:1 },
        startInventory: { corn:4, oil:3, silicon:2, iron:0, coal:0, rubber:0 },
        canMake: ["airplane","food_product","semiconductor"],
        needs: ["iron","rubber","coal"],
        money: 1200, color:"#3b82f6",
        productionTip:"💬 철광석(호주)과 천연고무(브라질)를 수입해야 항공기를 만들 수 있어요!"
    },
    japan: {
        name:"일본", flag:"🇯🇵",
        desc:"자동차·전자 강국이지만 에너지 자원이 거의 없어요.",
        story:"🚗 일본은 자동차와 전자제품 기술이 세계 최고예요. 그런데 자동차를 만들려면 철광석, 원유, 천연고무가 꼭 필요해요. 이 자원들이 일본 땅에는 거의 없어서 반드시 수입해야 해요!",
        produces: { silicon:1 },
        startInventory: { silicon:2, oil:0, iron:0, coal:0, rubber:0, corn:0 },
        canMake: ["car","electronics","steel"],
        needs: ["oil","iron","coal","rubber","corn"],
        money: 1100, color:"#f59e0b",
        productionTip:"💬 원유(사우디)·철광석(호주)·천연고무(브라질)를 수입해야 자동차·전자제품을 생산할 수 있어요!"
    },
    germany: {
        name:"독일", flag:"🇩🇪",
        desc:"자동차·기계 강국, 석탄은 있지만 원유와 철광석이 부족해요.",
        story:"⚙️ 독일은 세계 최고의 자동차와 기계를 생산해요. 자동차를 만들려면 철강이 필요하고, 철강 생산에는 석탄과 철광석이 필요해요. 철광석은 수입하지만, 석탄은 스스로 생산할 수 있어요!",
        produces: { coal:2, silicon:1 },
        startInventory: { coal:3, silicon:2, oil:0, iron:0, rubber:0, corn:0 },
        canMake: ["car","steel","chemical"],
        needs: ["oil","iron","rubber","corn"],
        money: 1100, color:"#6b7280",
        productionTip:"💬 철광석(호주)과 원유(사우디)를 수입해야 자동차와 철강을 만들 수 있어요!"
    },
    saudi: {
        name:"사우디아라비아", flag:"🇸🇦",
        desc:"세계 최대 원유 보유국! 하지만 식량과 첨단 기술품은 모두 수입해요.",
        story:"🛢️ 사우디에는 세계에서 가장 많은 원유가 있어요. 자동차, 반도체, 식량까지 거의 모든 것을 원유 판매 수익으로 수입해요. 만약 무역을 못 한다면 사우디 국민들은 먹을 것도, 쓸 물건도 없어져요!",
        produces: { oil:5 },
        startInventory: { oil:6, iron:0, silicon:0, coal:0, rubber:0, corn:0 },
        canMake: ["chemical"],
        needs: ["corn","iron","silicon","coal","rubber"],
        money: 1300, color:"#10b981",
        productionTip:"💬 원유를 수출하고, 식량(미국·브라질)과 반도체(한국)·자동차(일본·독일)를 수입하세요!"
    },
    australia: {
        name:"호주", flag:"🇦🇺",
        desc:"철광석·석탄 최대 수출국! 제조업보다 자원 수출이 주력이에요.",
        story:"⛏️ 호주는 광대한 땅에 철광석과 석탄이 엄청나게 많아요. 이 원자재를 한국·일본·중국에 팔아 자동차, 전자제품, 식량을 사와요. 자원을 팔아 필요한 물건을 사는 것이 바로 무역이에요!",
        produces: { iron:4, coal:2 },
        startInventory: { iron:5, coal:3, oil:0, silicon:0, rubber:0, corn:0 },
        canMake: ["steel"],
        needs: ["oil","silicon","rubber","corn"],
        money: 900, color:"#f97316",
        productionTip:"💬 철광석·석탄을 수출하고 원유(사우디)와 식량(미국)을 수입하세요!"
    },
    brazil: {
        name:"브라질", flag:"🇧🇷",
        desc:"커피·식량·철광석 보유국. 하지만 첨단 제품은 수입해야 해요.",
        story:"🌱 브라질은 풍부한 열대 우림에서 천연고무가 나고, 광활한 농지에서 식량도 생산돼요. 철광석도 있어요! 그런데 반도체·자동차는 만들 기술이 없어서 한국·일본에서 수입해야 해요.",
        produces: { corn:2, rubber:2, iron:2 },
        startInventory: { corn:3, rubber:3, iron:3, oil:0, silicon:0, coal:0 },
        canMake: ["food_product","steel"],
        needs: ["oil","silicon","coal"],
        money: 850, color:"#22c55e",
        productionTip:"💬 식량·천연고무·철광석을 수출하고 원유(사우디)와 반도체(한국)를 수입하세요!"
    },
    china: {
        name:"중국", flag:"🇨🇳",
        desc:"세계의 공장! 대규모 제조업이 강점이지만 원유는 수입해요.",
        story:"🏭 중국은 엄청나게 많은 사람들이 공장에서 일해요. 전자제품을 싸게 많이 만들 수 있어요. 하지만 공장을 돌리려면 원유와 철광석, 식량이 필요해요. 이 자원들을 여러 나라에서 수입해요!",
        produces: { coal:3, silicon:1 },
        startInventory: { coal:4, silicon:2, oil:0, iron:0, rubber:0, corn:0 },
        canMake: ["electronics","steel","food_product"],
        needs: ["oil","iron","rubber","corn"],
        money: 1000, color:"#ef4444",
        productionTip:"💬 원유(사우디)·철광석(호주)·식량(미국·브라질)을 수입해야 전자제품을 생산할 수 있어요!"
    }
};

// ─── 세계 무역 이벤트 ───
const EVENTS = [
    { text:"⛽ 국제 유가 급등! 원유 가격 +30%", affects:"resource", resourceId:"oil",  multi:1.3 },
    { text:"🚢 물류 대란! 이번 턴 모든 거래 비용 +15%",                                multi:1.15 },
    { text:"📉 글로벌 경기 침체! 완제품 가격 -20%",      affects:"goods",              multi:0.8  },
    { text:"🤝 자유무역협정 체결! 이번 턴 거래 비용 -10%",                             multi:0.9  },
    { text:"⛏️ 철광석 공급 부족! 철광석 가격 +40%",    affects:"resource", resourceId:"iron", multi:1.4 },
    { text:"🌾 식량 위기! 식량 가격 +50%",              affects:"resource", resourceId:"corn", multi:1.5 },
    { text:"💻 반도체 수요 폭증! 완제품 가격 +25%",     affects:"goods",              multi:1.25 },
    // 추가된 변동 이벤트
    { text:"📈 원자재 가격 소폭 상승! 수입가 +10%",      affects:"resource", multi:1.1 },
    { text:"📉 자원 풍작! 원자재 가격 소폭 하락! 수입가 -10%", affects:"resource", multi:0.9 },
    { text:"🎉 수출 시장 호황! 완제품 수출가 +15%",       affects:"goods",    multi:1.15 },
    { text:"⚠️ 수출 경쟁 심화! 완제품 수출가 -10%",       affects:"goods",    multi:0.9 },
];

// ─── 앱 상태 ───
const G = {
    purpose:"class", playerName:"",
    playerCountryId:null, playerCountry:null,
    maxTurns:5, turn:1,
    money:0,
    inventory:{},     // { oil:0, iron:2, ... }  원자재 재고
    goodsInventory:{}, // { car:1, ... }  완제품 재고
    exportCount:0, importCount:0, totalEarned:0, totalSpent:0,
    moneyHistory:[], tradeLog:[],
    partners:[],
    currentEvent:null,
    miniChart:null, resultChart:null,
    phase:"import", // import → produce → export 턴 진행
};

let currentNego = null;

// ─── 마스킹 (이름 없으므로 단순화) ───
function maskName(n) { return n || "학생"; }

// ─── 화면 전환 ───
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// ─── HUD ───
function updateHUD() {
    const hud = document.getElementById("hud");
    hud.style.display = "flex";
    hud.style.gap = "1rem";
    hud.style.alignItems = "center";
    document.getElementById("hud-country").textContent = G.playerCountry.flag + " " + G.playerCountry.name;
    document.getElementById("hud-money").textContent = "$" + G.money.toLocaleString();
    document.getElementById("hud-turn").textContent = `${G.turn} 사이클`;
}

// ─── GDP 지표 업데이트 ───
function updateGDP() {
    const initial = G.playerCountry.money;
    const current = G.money;
    const rate = ((current - initial) / initial * 100).toFixed(1);
    const balance = G.totalEarned - G.totalSpent;
    const rateNum = parseFloat(rate);

    document.getElementById("gdp-initial").textContent = "$" + initial.toLocaleString();
    document.getElementById("gdp-current").textContent = "$" + current.toLocaleString();

    const rateEl = document.getElementById("gdp-rate");
    rateEl.textContent = (rateNum >= 0 ? "▲ +" : "▼ ") + rate + "%";
    rateEl.style.color = rateNum >= 0 ? "var(--green)" : "var(--red)";

    const balEl = document.getElementById("gdp-balance");
    balEl.textContent = (balance >= 0 ? "+" : "") + "$" + balance.toLocaleString();
    balEl.style.color = balance >= 0 ? "var(--green)" : "var(--red)";

    // 막대 그래프 (최대 200% 성장 기준)
    const barPct = Math.min(Math.max((rateNum / 200) * 100, 0), 100);
    document.getElementById("gdp-bar").style.width = barPct + "%";
    document.getElementById("gdp-bar-desc").textContent =
        `초기 대비 ${rateNum >= 0 ? "+" : ""}${rate}% ${rateNum >= 0 ? "성장" : "감소"}`;

    // 수출 횟수 업데이트
    document.getElementById("asset-exports").textContent = G.exportCount + "회";
}

// ─── 로컬 저장 함수 (localStorage 기반) ───
function syncState() {
    if (!G.studentId) return;
    try {
        localStorage.setItem('trade_game_student_' + G.studentId, JSON.stringify(G));
    } catch (e) {
        console.error("로컬 저장 실패:", e);
    }
}

// ─── 앱 시작 시 ───
document.addEventListener("DOMContentLoaded", () => {
    showScreen("sec-login");
});

// ─── 로그인 로직 (localStorage 기반) ───
document.getElementById('btn-login').addEventListener('click', () => {
    const gradeClass = document.getElementById('input-grade-class').value.trim();
    const name = document.getElementById('input-name').value.trim();
    const pin = document.getElementById('input-pin').value.trim();

    if (!gradeClass || !name || !pin) {
        alert("모든 정보를 입력하세요.");
        return;
    }
    if (!/^\d{4}$/.test(pin)) {
        alert("비밀번호는 숫자 4자리로 입력하세요.");
        return;
    }

    // localStorage에서 학생 검색 (학년반 + 이름 키)
    const studentKey = 'trade_game_info_' + gradeClass + '_' + name;
    const existingRaw = localStorage.getItem(studentKey);

    let student;
    if (existingRaw) {
        student = JSON.parse(existingRaw);
        // PIN 검증
        if (student.pin !== pin) {
            alert('이미 등록된 이름입니다. 비밀번호를 확인하세요.');
            return;
        }
    } else {
        // 새 학생 생성
        student = {
            id: Date.now().toString(),
            gradeClass,
            name,
            pin,
        };
        localStorage.setItem(studentKey, JSON.stringify(student));
        // 전체 학생 목록에 추가 (교사 대시보드용)
        const allKeys = JSON.parse(localStorage.getItem('trade_game_all_keys') || '[]');
        if (!allKeys.includes(studentKey)) {
            allKeys.push(studentKey);
            localStorage.setItem('trade_game_all_keys', JSON.stringify(allKeys));
        }
    }

    G.studentId = student.id;
    G.playerName = student.name;

    // 저장된 게임 상태 복구 시도
    const savedState = localStorage.getItem('trade_game_student_' + student.id);
    if (savedState) {
        try {
            Object.assign(G, JSON.parse(savedState));
            showScreen("sec-game");
            updateHUD();
            renderGameUI();
            initMiniChart();
            updateMiniChart();
            alert(`${G.playerName}님, 이전 무역을 이어서 진행합니다!`);
        } catch (e) {
            showScreen("sec-map");
            initMap();
        }
    } else {
        // 새 게임
        showScreen("sec-map");
        initMap();
    }
});

// =====================================================
// 화면 1: 세계지도 국가 선택
// =====================================================
function initMap() {
    document.querySelectorAll(".country-list-card").forEach(card => {
        card.addEventListener("click", () => {
            document.querySelectorAll(".country-list-card").forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            showCountryInfo(card.dataset.country);
        });
    });
}

function showCountryInfo(cid) {
    const c = COUNTRIES[cid];
    G.playerCountryId = cid;

    document.getElementById("cip-flag").textContent = c.flag;
    document.getElementById("cip-name").textContent = c.name;
    document.getElementById("cip-desc").textContent = c.desc;
    document.getElementById("cip-story").textContent = c.story;

    // 자연 생산 자원
    const prodEl = document.getElementById("cip-produces");
    prodEl.innerHTML = Object.entries(c.produces).map(([rid, qty]) =>
        `<div class="good-tag">${RESOURCES[rid].emoji} ${RESOURCES[rid].name} (+${qty}/턴)</div>`
    ).join("") || "<div class='good-tag'>없음</div>";

    // 생산 가능 완제품
    const madeEl = document.getElementById("cip-makes");
    madeEl.innerHTML = c.canMake.map(gid => {
        const g = GOODS[gid];
        const reqs = Object.entries(g.requires).map(([r,q]) => `${RESOURCES[r].emoji}${q}`).join("+");
        return `<div class="good-tag">${g.emoji} ${g.name} <small style="color:var(--text-secondary)">(${reqs})</small></div>`;
    }).join("");

    // 반드시 수입해야 하는 자원
    const needEl = document.getElementById("cip-needs");
    needEl.innerHTML = c.needs.map(rid =>
        `<div class="good-tag need-tag">${RESOURCES[rid].emoji} ${RESOURCES[rid].name}</div>`
    ).join("");

    document.getElementById("country-info-panel").classList.remove("hidden");
}

document.getElementById("btn-select-country").addEventListener("click", () => {
    if (!G.playerCountryId) return;
    startGame();
});

// =====================================================
// 화면 2: 게임 시작
// =====================================================
function startGame() {
    const c = COUNTRIES[G.playerCountryId];
    G.playerCountry = c;
    G.money = 1500; // 초기 자금 1500으로 설정
    G.inventory = { ...c.startInventory };
    G.goodsInventory = {};
    G.turn = 1;
    G.exportCount = 0; G.importCount = 0;
    G.totalEarned = 0; G.totalSpent = 0;
    G.moneyHistory = [c.money];
    G.tradeLog = [];
    G.currentEvent = null;
    G.phase = "import";

    const allIds = Object.keys(COUNTRIES).filter(id => id !== G.playerCountryId);
    G.partners = shuffle(allIds).slice(0, 5).map(id => ({
        id, ...COUNTRIES[id], relation:"neutral"
    }));

    syncState(); // 첫 시작 시 저장

    showScreen("sec-game");
    updateHUD();
    startTurn();
    initMiniChart();
}

function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }

// ─── 턴 시작 ───
function startTurn() {
    // 자연 생산
    const c = G.playerCountry;
    Object.entries(c.produces).forEach(([rid, qty]) => {
        G.inventory[rid] = (G.inventory[rid] || 0) + qty;
    });

    // 이벤트 (2턴부터 30% 확률)
    G.currentEvent = (G.turn > 1 && Math.random() < 0.35)
        ? EVENTS[Math.floor(Math.random() * EVENTS.length)] : null;

    G.phase = "import";
    renderGameUI();
    updateHUD();
}

// ─── 메인 UI 렌더링 ───
function renderGameUI() {
    renderResourcePanel();
    renderProductionPanel();
    renderMarketPanel();
    renderPhaseNav();

    const eventEl = document.getElementById("event-banner");
    if (G.currentEvent) {
        eventEl.textContent = G.currentEvent.text;
        eventEl.classList.remove("hidden");
    } else {
        eventEl.classList.add("hidden");
    }
    document.getElementById("turn-label").textContent = `${G.turn}턴`;

    // 자금 및 GDP 업데이트
    document.getElementById("asset-money").textContent = "$" + G.money.toLocaleString();
    if (G.playerCountry) updateGDP();
}

// ─── 페이즈 탭 ───
function renderPhaseNav() {
    const phases = [
        { id:"import",  label:"1️⃣ 원자재 수입" },
        { id:"produce", label:"2️⃣ 상품 생산" },
        { id:"export",  label:"3️⃣ 상품 수출" },
    ];
    let html = phases.map(p =>
        `<button class="phase-btn ${G.phase === p.id ? "active" : ""}" onclick="switchPhase('${p.id}')">${p.label}</button>`
    ).join("");

    if (G.phase === "export") {
        html += `<button id="btn-end-cycle" class="btn btn-primary" style="margin-left:auto;">다음 생산 사이클 ➡️</button>`;
    }

    document.getElementById("phase-nav").innerHTML = html;

    if (G.phase === "export") {
        document.getElementById("btn-end-cycle").addEventListener("click", () => {
            G.turn++;
            syncState();
            startTurn();
        });
    }
}

window.switchPhase = function(phase) {
    G.phase = phase;
    renderGameUI();
};

// ─── 패널 1: 내 자원 현황 ───
function renderResourcePanel() {
    const c = G.playerCountry;
    const allResourceIds = Object.keys(RESOURCES);

    // 보유 원자재 현황
    const resRows = allResourceIds.map(rid => {
        const r = RESOURCES[rid];
        const qty = G.inventory[rid] || 0;
        const isNeeded = c.needs.includes(rid);
        const isProduce = rid in c.produces;
        const status = qty === 0 && isNeeded
            ? `<span class="res-status danger">❌ 부족! 수입 필요</span>`
            : qty > 0 ? `<span class="res-status ok">✅ 보유 ${qty}개</span>`
            : `<span class="res-status neutral">－</span>`;
        if (!isProduce && !isNeeded && qty === 0) return "";
        return `<div class="res-row">
            <span>${r.emoji} ${r.name}</span>
            <div style="display:flex;align-items:center;gap:0.5rem;">
                <span class="res-qty ${qty === 0 && isNeeded ? "red" : "normal"}">${qty}개</span>
                ${status}
            </div>
        </div>`;
    }).filter(Boolean).join("");

    // 보유 완제품
    const goodsRows = Object.entries(G.goodsInventory).map(([gid, qty]) => {
        const g = GOODS[gid];
        return qty > 0 ? `<div class="res-row">
            <span>${g.emoji} ${g.name}</span>
            <span class="res-qty normal">${qty}개 (수출 가능)</span>
        </div>` : "";
    }).filter(Boolean).join("");

    document.getElementById("resource-panel-content").innerHTML = `
        <div class="res-section">
            <h4>🪨 보유 원자재</h4>
            ${resRows || "<p style='color:var(--text-secondary);font-size:0.85rem;'>보유 원자재 없음</p>"}
        </div>
        <div class="res-section">
            <h4>📦 생산된 완제품</h4>
            ${goodsRows || "<p style='color:var(--text-secondary);font-size:0.85rem;'>생산된 완제품 없음 → 생산 단계로 이동하세요</p>"}
        </div>
        <div class="res-section production-tip">
            <p>${c.productionTip}</p>
        </div>
    `;

    document.getElementById("asset-money").textContent = "$" + G.money.toLocaleString();
}

// ─── 패널 2: 원자재 수입 (수입 시장) ───
function renderMarketPanel() {
    const eventMulti = G.currentEvent ? G.currentEvent.multi : 1;

    let html = `<div class="market-explain">
        <p>🌐 <strong>세계 원자재 시장</strong>: 상품 생산에 필요한 원자재를 다른 나라에서 구입하세요.</p>
    </div><div class="market-grid">`;

    // 시장에 나온 원자재 수집
    const availableResources = {};
    G.partners.forEach(partner => {
        Object.entries(partner.produces).forEach(([rid, prodQty]) => {
            if (!availableResources[rid]) availableResources[rid] = [];
            availableResources[rid].push(partner);
        });
    });

    if (Object.keys(availableResources).length === 0) {
        html += `<div class="empty-msg">현재 수입 가능한 원자재가 없습니다.</div>`;
    } else {
        Object.entries(availableResources).forEach(([rid, sellers]) => {
            const r = RESOURCES[rid];
            let basePrice = 80 + Object.keys(RESOURCES).indexOf(rid) * 30;
            // 이벤트 영향
            if (G.currentEvent && G.currentEvent.affects === "resource") {
                if (!G.currentEvent.resourceId || G.currentEvent.resourceId === rid) {
                    basePrice = Math.round(basePrice * G.currentEvent.multi);
                }
            }

            html += `<div class="market-card">
                <div class="mc-top" style="display:flex; align-items:center; gap:0.8rem; margin-bottom:0.8rem;">
                    <span style="font-size:2rem;">${r.emoji}</span>
                    <div>
                        <strong>${r.name}</strong>
                        <div style="font-size:0.8rem;color:var(--text-secondary);">${r.desc}</div>
                        <div style="font-size:0.8rem;">단가: <b style="color:var(--green)">$${basePrice}</b></div>
                    </div>
                </div>
                <div class="market-form" style="display:flex; flex-wrap:wrap; gap:0.4rem; align-items:center;">
                    <select id="imp-target-${rid}" class="form-control" style="flex:2">
                        ${sellers.map(p => `<option value="${p.id}">${p.flag} ${p.name}</option>`).join("")}
                    </select>
                    <input type="number" id="imp-qty-${rid}" value="1" min="1" max="10" class="form-control qty-input">
                    <button class="btn btn-primary btn-sm" onclick="openNegotiation('import', '${rid}', ${basePrice})">협상 시작</button>
                </div>
                <small style="color:var(--text-secondary);margin-top:0.3rem;display:block;">수입 대상국 / 수량</small>
            </div>`;
        });
    }

    html += "</div>";

    if (document.getElementById("market-panel-content")) {
        document.getElementById("market-panel-content").innerHTML = html;
    }
}

// ─── 패널 3: 생산 ───
function renderProductionPanel() {
    const c = G.playerCountry;
    let html = `<div class="prod-explain">
        <p>🏭 <strong>상품 생산</strong>: 수입한 원자재를 조합해서 완제품을 만드세요. 완제품을 만들어야 비싸게 수출할 수 있어요!</p>
    </div><div class="prod-grid">`;

    c.canMake.forEach(gid => {
        const g = GOODS[gid];
        const canMake = Object.entries(g.requires).every(([rid, qty]) => (G.inventory[rid]||0) >= qty);
        const reqHtml = Object.entries(g.requires).map(([rid, qty]) => {
            const have = G.inventory[rid] || 0;
            const ok = have >= qty;
            return `<span class="req-item ${ok ? "ok" : "lack"}">${RESOURCES[rid].emoji}${RESOURCES[rid].name} ${have}/${qty}${ok ? "✅" : "❌"}</span>`;
        }).join("");

        html += `<div class="prod-card ${canMake ? "can-produce" : "cannot-produce"}">
            <div class="pc-top">
                <span style="font-size:2.5rem;">${g.emoji}</span>
                <div>
                    <strong>${g.name}</strong>
                    <div style="font-size:0.8rem;color:var(--text-secondary);">${g.desc}</div>
                    <div style="font-size:0.8rem;color:var(--green);font-weight:700;">판매가: $${g.basePrice}</div>
                </div>
            </div>
            <div class="req-list">${reqHtml}</div>
            ${canMake
                ? `<div class="prod-action">
                       <input type="number" id="prod-qty-${gid}" value="1" min="1" max="5" class="form-control qty-input">
                       <button class="btn btn-primary btn-sm" onclick="doProduce('${gid}')">생산하기</button>
                   </div>`
                : `<div class="prod-no">❌ 원자재 부족 → 수입 단계에서 구입하세요</div>`
            }
        </div>`;
    });
    html += "</div>";

    if (document.getElementById("production-panel-content")) {
        document.getElementById("production-panel-content").innerHTML = html;
    }
}

window.doProduce = function(gid) {
    const g = GOODS[gid];
    const qtyEl = document.getElementById(`prod-qty-${gid}`);
    const qty = parseInt(qtyEl.value);
    if (isNaN(qty) || qty < 1) { alert("수량을 입력하세요."); return; }

    // 원자재 충분 확인
    const notEnough = Object.entries(g.requires).filter(([rid, need]) => (G.inventory[rid]||0) < need * qty);
    if (notEnough.length > 0) {
        const msg = notEnough.map(([rid, need]) =>
            `${RESOURCES[rid].emoji}${RESOURCES[rid].name}: 필요 ${need*qty}개, 보유 ${G.inventory[rid]||0}개`
        ).join("\n");
        alert(`원자재가 부족합니다:\n${msg}`);
        return;
    }

    // 원자재 소비
    Object.entries(g.requires).forEach(([rid, need]) => {
        G.inventory[rid] -= need * qty;
    });
    G.goodsInventory[gid] = (G.goodsInventory[gid] || 0) + qty;
    G.tradeLog.push({ type:"produce", text:`🏭 ${g.name} ${qty}개 생산 완료`, turn:G.turn });
    alert(`✅ ${g.name} ${qty}개 생산 완료!`);
    renderResourcePanel();
    renderProductionPanel();
    syncState(); // 생산 완료 시 동기화
};

// ─── 패널 4: 수출 ───
function renderExportPanel() {
    let html = `<div class="prod-explain">
        <p>📤 <strong>상품 수출</strong>: 생산한 완제품을 다른 나라에 팔아 자금을 늘리세요!</p>
    </div>`;

    const hasGoods = Object.values(G.goodsInventory).some(v => v > 0);
    if (!hasGoods) {
        html += `<div class="empty-msg">생산된 완제품이 없습니다. → 생산 단계로 이동해 상품을 만드세요!</div>`;
    } else {
        html += `<div class="export-grid">`;
        Object.entries(G.goodsInventory).forEach(([gid, qty]) => {
            if (qty === 0) return;
            const g = GOODS[gid];
            const eventMulti = (G.currentEvent && G.currentEvent.affects === "goods") ? G.currentEvent.multi : 1;
            const suggestPrice = Math.round(g.basePrice * eventMulti);

            html += `<div class="export-card">
                <div class="ec-top">
                    <span style="font-size:2rem;">${g.emoji}</span>
                    <div>
                        <strong>${g.name}</strong>
                        <div style="font-size:0.8rem;color:var(--text-secondary);">재고: <b style="color:var(--blue)">${qty}개</b></div>
                        <div style="font-size:0.8rem;">권장 판매가: <b style="color:var(--green)">$${suggestPrice}</b></div>
                    </div>
                </div>
                <div class="export-form">
                    <select id="exp-target-${gid}" class="form-control" style="flex:2">
                        ${G.partners.map(p => `<option value="${p.id}">${p.flag} ${p.name}</option>`).join("")}
                    </select>
                    <input type="number" id="exp-qty-${gid}" value="1" min="1" max="${qty}" class="form-control qty-input">
                    <button class="btn btn-primary btn-sm" onclick="openNegotiation('export', '${gid}', ${suggestPrice})">협상 시작</button>
                </div>
                <small style="color:var(--text-secondary);">대상국 / 수량</small>
            </div>`;
        });
        html += "</div>";
    }

    if (document.getElementById("export-panel-content")) {
        document.getElementById("export-panel-content").innerHTML = html;
    }
}

// ─── 페이즈 전환 (탭 클릭 시 콘텐츠 렌더링) ───
const origSwitchPhase = window.switchPhase;
window.switchPhase = function(phase) {
    G.phase = phase;
    renderPhaseNav();
    const panels = ["import-tab","produce-tab","export-tab"];
    panels.forEach(p => {
        const el = document.getElementById(p);
        if (el) el.style.display = "none";
    });
    if (phase === "import") {
        document.getElementById("import-tab").style.display = "block";
        renderMarketPanel();
    } else if (phase === "produce") {
        document.getElementById("produce-tab").style.display = "block";
        renderProductionPanel();
    } else if (phase === "export") {
        document.getElementById("export-tab").style.display = "block";
        renderExportPanel();
    }
};

// ─── 다음 턴 ───
document.getElementById("btn-end-turn").addEventListener("click", () => {
    G.moneyHistory.push(G.money);
    updateMiniChart();
    if (G.turn >= G.maxTurns) {
        showResult();
        return;
    }
    G.turn++;
    startTurn();
    window.switchPhase("import");
});

// ─── 미니 차트 ───
function initMiniChart() {
    const ctx = document.getElementById("mini-chart").getContext("2d");
    if (G.miniChart) G.miniChart.destroy();
    G.miniChart = new Chart(ctx, {
        type:"line",
        data:{ labels:["시작"], datasets:[{ data:[G.money], borderColor:"#38bdf8", backgroundColor:"rgba(56,189,248,0.1)", fill:true, tension:0.4, pointRadius:3 }] },
        options:{ responsive:true, animation:false, plugins:{legend:{display:false}},
            scales:{ x:{display:false}, y:{grid:{color:"rgba(255,255,255,0.05)"}, ticks:{color:"#7c8db0",font:{size:10}}} } }
    });
    window.switchPhase("import");
}

function updateMiniChart() {
    if (!G.miniChart) return;
    const data = [...G.moneyHistory, G.money];
    G.miniChart.data.labels = data.map((_,i) => i === 0 ? "시작" : `${i}턴`);
    G.miniChart.data.datasets[0].data = data;
    G.miniChart.update();
}

// =====================================================
// 결과 화면
// =====================================================
function showResult() {
    showScreen("sec-result");
    const balance = G.totalEarned - G.totalSpent;
    const profit = G.money - G.playerCountry.money;
    document.getElementById("result-flag").textContent = G.playerCountry.flag;
    document.getElementById("result-title").textContent = `${G.playerCountry.flag} ${G.playerCountry.name} 최종 무역 리포트`;
    document.getElementById("result-money").textContent = "$" + G.money.toLocaleString();
    document.getElementById("result-exports").textContent = G.exportCount + "회";
    document.getElementById("result-imports").textContent = G.importCount + "회";
    const balEl = document.getElementById("result-balance");
    balEl.textContent = (balance >= 0 ? "+" : "") + "$" + balance.toLocaleString();
    balEl.style.color = balance >= 0 ? "var(--green)" : "var(--red)";

    let comment = "";
    if (profit > 600) comment = "🏆 탁월한 무역 전략가! 원자재를 적극 수입해 완제품을 만들어 수출한 훌륭한 전략이에요!";
    else if (profit > 0) comment = "👍 성공적인 무역! 수입한 원자재로 상품을 생산하고 수출해 자산을 늘렸어요.";
    else comment = "📚 원자재를 충분히 수입하고 완제품을 더 많이 생산해 수출해 보세요!";
    document.getElementById("result-comment").textContent = comment;

    document.getElementById("trade-log").innerHTML = G.tradeLog.map(l =>
        `<div class="log-entry ${l.type}">턴${l.turn} ${l.text}</div>`
    ).join("") || `<div style="color:var(--text-secondary)">거래 기록이 없습니다.</div>`;

    const ctx = document.getElementById("result-chart").getContext("2d");
    if (G.resultChart) G.resultChart.destroy();
    const data = [...G.moneyHistory, G.money];
    G.resultChart = new Chart(ctx, {
        type:"line",
        data:{ labels:data.map((_,i)=>i===0?"시작":`${i}턴`),
               datasets:[{ label:"보유 자산($)", data, borderColor:"#38bdf8", backgroundColor:"rgba(56,189,248,0.15)", fill:true, tension:0.4, pointRadius:5, pointBackgroundColor:"#38bdf8" }] },
        options:{ responsive:true, plugins:{legend:{labels:{color:"#f0f4ff"}}},
            scales:{ x:{ticks:{color:"#7c8db0"},grid:{color:"rgba(255,255,255,0.05)"}}, y:{ticks:{color:"#7c8db0"},grid:{color:"rgba(255,255,255,0.05)"}} } }
    });
}

document.getElementById("btn-export-csv").addEventListener("click", () => {
    let csv = "\uFEFF이름,국가,최종자산,수출횟수,수입횟수\n";
    csv += `${G.playerName},${G.playerCountry.name},${G.money},${G.exportCount},${G.importCount}\n`;
    const a = document.createElement("a");
    a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    a.download = `무역시뮬결과_${G.playerName}.csv`; a.click();
});

document.getElementById("btn-destroy").addEventListener("click", () => {
    if (confirm("모든 세션 기록을 즉시 파기하고 나라 선택으로 돌아갑니다.")) {
        Object.assign(G, { playerCountryId:null, playerCountry:null, money:0, inventory:{}, goodsInventory:{},
            exportCount:0, importCount:0, totalEarned:0, totalSpent:0, moneyHistory:[], tradeLog:[], partners:[], currentEvent:null, playerName:"" });
        document.getElementById("hud").style.display = "none";
        showScreen("sec-map");
        document.querySelectorAll(".country-list-card").forEach(c => c.classList.remove("selected"));
        document.getElementById("country-info-panel").classList.add("hidden");
    }
});

document.getElementById("btn-retry").addEventListener("click", () => {
    showScreen("sec-map");
    document.querySelectorAll(".country-list-card").forEach(c => c.classList.remove("selected"));
    document.getElementById("country-info-panel").classList.add("hidden");
});

// ─── 가격 협상 모달 로직 ───
const negoModal = document.getElementById("modal-negotiation");
document.getElementById("close-modal-nego").addEventListener("click", () => { negoModal.style.display = "none"; });
document.getElementById("btn-nego-cancel").addEventListener("click", () => {
    alert("협상이 결렬되었습니다.");
    negoModal.style.display = "none";
});

window.openNegotiation = function(type, itemId, basePrice) {
    const qtyId = type === 'import' ? `imp-qty-${itemId}` : `exp-qty-${itemId}`;
    const targetId = type === 'import' ? `imp-target-${itemId}` : `exp-target-${itemId}`;
    
    const qty = parseInt(document.getElementById(qtyId).value);
    if (isNaN(qty) || qty < 1) { alert("수량을 올바르게 입력하세요."); return; }
    
    if (type === 'export' && (G.goodsInventory[itemId] || 0) < qty) {
        alert("재고가 부족합니다."); return;
    }

    const partnerId = document.getElementById(targetId).value;
    const partner = G.partners.find(p => p.id === partnerId);
    
    // AI의 초기 제시가 계산 (기본 가격에서 -5% ~ +10% 랜덤)
    const variance = (Math.random() * 0.15) - 0.05; 
    let aiPrice = Math.round(basePrice * (1 + variance));

    // 수입 시 유저가 돈이 있는지 확인
    if (type === 'import' && G.money < (aiPrice * qty)) {
        alert(`자금이 부족하여 협상 테이블에 앉을 수 없습니다.\n보유: $${G.money.toLocaleString()}`);
        return;
    }

    currentNego = {
        type,
        itemId,
        qty,
        partner,
        basePrice, // 절대 기준가
        aiPrice, // 현재 상대방이 제시한 가격
        tries: 3
    };

    const itemObj = type === 'import' ? RESOURCES[itemId] : GOODS[itemId];
    
    document.getElementById("nego-partner").textContent = partner.flag;
    document.getElementById("nego-title").textContent = `🤝 ${partner.name}과(와)의 협상`;
    document.getElementById("nego-item").textContent = `${itemObj.emoji} ${itemObj.name} x ${qty}개`;
    document.getElementById("nego-ai-price").textContent = `$${aiPrice.toLocaleString()}`;
    document.getElementById("nego-my-price").value = aiPrice;
    document.getElementById("nego-tries").textContent = currentNego.tries;
    
    document.getElementById("nego-bubble").textContent = type === 'import' 
        ? `우리 자원을 사가겠다고요? 1개당 $${aiPrice}에 드리겠습니다.` 
        : `그 물건을 사고 싶군요. 1개당 $${aiPrice}면 충분하겠죠?`;
        
    negoModal.style.display = "flex";
};

document.getElementById("btn-nego-propose").addEventListener("click", () => {
    if (!currentNego) return;
    
    const myPrice = parseInt(document.getElementById("nego-my-price").value);
    if (isNaN(myPrice) || myPrice < 1) { alert("금액을 올바르게 입력하세요."); return; }
    
    currentNego.tries--;
    document.getElementById("nego-tries").textContent = currentNego.tries;
    
    // 네고 성공 확률 계산
    const { type, basePrice } = currentNego;
    // 수입일 경우 유저는 싸게 사길 원함. (myPrice < basePrice)
    // 수출일 경우 유저는 비싸게 팔길 원함. (myPrice > basePrice)
    
    // 유저가 요구하는 할인율/마진율 (0.1 = 10% 이득)
    const diffRatio = type === 'import' 
        ? (basePrice - myPrice) / basePrice 
        : (myPrice - basePrice) / basePrice;
    
    let acceptProb = 1.0;
    if (diffRatio <= 0) {
        acceptProb = 1.0; // 유저가 손해보거나 정가대로면 무조건 수락
    } else if (diffRatio < 0.1) {
        acceptProb = 0.8; // 10% 미만 요구: 80% 확률 수락
    } else if (diffRatio < 0.2) {
        acceptProb = 0.3; // 20% 미만 요구: 30% 확률 수락
    } else {
        acceptProb = 0.0; // 20% 이상 무리한 요구는 무조건 거절
    }

    if (Math.random() < acceptProb) {
        // 수락됨
        currentNego.aiPrice = myPrice;
        document.getElementById("nego-bubble").textContent = `좋습니다. $${myPrice}에 거래합시다!`;
        document.getElementById("nego-ai-price").textContent = `$${myPrice.toLocaleString()}`;
    } else {
        // 거절됨
        if (currentNego.tries > 0) {
            document.getElementById("nego-bubble").textContent = `그 가격은 곤란합니다. 양보할 수 없어요!`;
        } else {
            document.getElementById("nego-bubble").textContent = `터무니없는 가격이군요. 거래를 취소하겠습니다!`;
            setTimeout(() => {
                alert("상대방이 불쾌해하며 협상장을 떠났습니다.");
                negoModal.style.display = "none";
            }, 1500);
        }
    }
});

document.getElementById("btn-nego-accept").addEventListener("click", () => {
    if (!currentNego) return;
    const { type, itemId, qty, partner, aiPrice } = currentNego;
    const total = qty * aiPrice;

    if (type === 'import') {
        if (G.money < total) {
            alert(`자금이 부족합니다. (필요: $${total.toLocaleString()})`);
            return;
        }
        G.money -= total;
        G.totalSpent += total;
        G.importCount++;
        G.inventory[itemId] = (G.inventory[itemId] || 0) + qty;
        const r = RESOURCES[itemId];
        G.tradeLog.push({ type:"import", text:`📥 ${partner.flag}${partner.name}에서 ${r.name} ${qty}개 수입 (단가 $${aiPrice}) → -$${total.toLocaleString()}`, turn:G.turn });
        alert(`✅ ${r.name} ${qty}개 수입 완료! (-$${total.toLocaleString()})`);
        
    } else if (type === 'export') {
        if ((G.goodsInventory[itemId]||0) < qty) {
            alert("재고가 부족합니다."); return;
        }
        G.goodsInventory[itemId] -= qty;
        
        // 10% 관세 적용
        const tariff = Math.floor(total * 0.1);
        const netProfit = total - tariff;
        
        G.money += netProfit;
        G.totalEarned += netProfit;
        G.exportCount++;
        partner.relation = "friendly";
        const g = GOODS[itemId];
        G.tradeLog.push({ type:"export", text:`📤 ${partner.flag}${partner.name}에 ${g.name} ${qty}개 수출 (단가 $${aiPrice}, 관세 -$${tariff.toLocaleString()}) → +$${netProfit.toLocaleString()}`, turn:G.turn });
        alert(`✅ 수출 성공! (관세 -$${tariff.toLocaleString()})\n최종 입금: +$${netProfit.toLocaleString()}`);
    }

    renderResourcePanel();
    if (type === 'import') renderMarketPanel();
    if (type === 'export') renderExportPanel();
    updateHUD();
    updateMiniChart();
    if (G.playerCountry) updateGDP();
    document.getElementById("asset-money").textContent = "$" + G.money.toLocaleString();
    syncState(); 
    
    negoModal.style.display = "none";
});

// ─── 공통 모달 열기/닫기 ───
const modal = document.getElementById("modal-policy");
document.getElementById("close-modal").addEventListener("click", () => { modal.style.display = "none"; });
window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });
function openModal(title, body) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").textContent = body;
    modal.style.display = "flex";
}

// ─── 교사 대시보드 로직 ───
const teacherModal = document.getElementById("modal-teacher");
document.getElementById("btn-teacher-mode").addEventListener("click", () => {
    teacherModal.style.display = "flex";
    document.getElementById("teacher-login-area").style.display = "block";
    document.getElementById("teacher-dashboard-area").style.display = "none";
    document.getElementById("teacher-pin").value = "";
});
document.getElementById("close-modal-teacher").addEventListener("click", () => { teacherModal.style.display = "none"; });

document.getElementById("btn-teacher-login").addEventListener("click", fetchTeacherData);
document.getElementById("btn-teacher-refresh").addEventListener("click", fetchTeacherData);

function fetchTeacherData() {
    const pin = document.getElementById("teacher-pin").value;
    if (pin !== "3405") {
        alert("비밀번호가 일치하지 않습니다.");
        return;
    }

    // localStorage에서 모든 학생 데이터 수집
    const allKeys = JSON.parse(localStorage.getItem('trade_game_all_keys') || '[]');
    const students = allKeys.map(key => {
        const infoRaw = localStorage.getItem(key);
        if (!infoRaw) return null;
        const info = JSON.parse(infoRaw);
        const stateRaw = localStorage.getItem('trade_game_student_' + info.id);
        const state = stateRaw ? JSON.parse(stateRaw) : null;
        return { ...info, state };
    }).filter(Boolean);

    document.getElementById("teacher-login-area").style.display = "none";
    document.getElementById("teacher-dashboard-area").style.display = "block";
    renderTeacherTable(students);
}

function renderTeacherTable(students) {
    const tbody = document.getElementById("teacher-tbody");
    if (students.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;">아직 접속한 학생이 없습니다.</td></tr>`;
        return;
    }

    tbody.innerHTML = students.map(s => {
        let flag = "-", cname = "선택 안 함", money = "$0", bal = "$0", expImp = "0 / 0", state = "대기중";
        
        if (s.state && s.state.playerCountry) {
            flag = s.state.playerCountry.flag;
            cname = s.state.playerCountry.name;
            money = "$" + s.state.money.toLocaleString();
            const balance = s.state.totalEarned - s.state.totalSpent;
            bal = `<span style="color:var(--${balance >= 0 ? 'green' : 'red'})">${balance >= 0 ? '+' : ''}$${balance.toLocaleString()}</span>`;
            expImp = `${s.state.exportCount} / ${s.state.importCount}`;
            state = `${s.state.turn}사이클 진행중`;
        }

        return `<tr>
            <td>${s.gradeClass}</td>
            <td><strong>${s.name}</strong></td>
            <td>${flag} ${cname}</td>
            <td style="font-weight:700;">${money}</td>
            <td>${bal}</td>
            <td>${expImp}</td>
            <td><span style="font-size:0.8rem;color:var(--blue);">${state}</span></td>
        </tr>`;
    }).join("");
}
document.getElementById("link-privacy").addEventListener("click", e => { e.preventDefault(); openModal("개인정보 처리방침", "처리 목적: 무역 학습 기록 관리\n처리 항목: 이름(가명), 게임 로그\n보유: 세션 종료 시 즉시 파기\n제3자 제공: 없음"); });
document.getElementById("link-terms").addEventListener("click", e => { e.preventDefault(); openModal("이용약관", "본 서비스는 초등 교육용 무료 디지털콘텐츠입니다.\n상업적 이용, 타인 정보 도용, 서비스 방해 행위를 금지합니다."); });
document.getElementById("link-contact").addEventListener("click", e => { e.preventDefault(); openModal("문의/담당자", "담당: 에듀텍 시뮬레이션 연구소\n시행일: 2026년 8월 13일"); });
