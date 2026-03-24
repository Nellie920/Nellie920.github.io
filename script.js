// ==========================================
// 【占卜結果資料區】
// 這裡可以隨意修改、新增，會自動隨機抽取
// ==========================================
const fortuneData = [
    {
        typeName: "🌟 大吉",
        category: "工作",
        desc: "今天你的工作表現將會非常亮眼，有機會獲得主管的賞識，所有的專案都能順利推進！",
        quote: "「繼續保持你的光芒，不要讓任何人使它黯淡。」"
    },
    {
        typeName: "💕 大吉",
        category: "愛情",
        desc: "桃花運爆棚！單身者有機會遇到心儀對象，有伴侶者感情將會大幅升溫，是個充滿甜意的一天。",
        quote: "「愛是一道光，如此美妙。」"
    },
    {
        typeName: "💰 中吉",
        category: "金錢",
        desc: "偏財運不錯，也許會在舊外套的口袋裡發現被遺忘的鈔票，或是購物時意外獲得很棒的小折扣。",
        quote: "「積少成多，每一塊錢都有它的魔法。」"
    },
    {
        typeName: "📚 中吉",
        category: "學業",
        desc: "學習力滿分的一天！原本卡關的知識點今天能突然豁然開朗，非常適合挑戰困難的科目。",
        quote: "「知識是別人偷不走的無價財富。」"
    },
    {
        typeName: "☕ 小吉",
        category: "生活",
        desc: "今天會是個平凡但充滿微小幸福的一天，可能是一杯好喝的咖啡，或是一陣舒服的微風。享受當下吧！",
        quote: "「平淡是福，能靜下心來呼吸就是一種幸運。」"
    },
    {
        typeName: "🏃‍♂️ 小吉",
        category: "健康",
        desc: "精神還算不錯，但要注意不要久坐，多起來走動伸展，並記得喝足夠的水。",
        quote: "「健康是你最強大的防備與資本。」"
    },
    {
        typeName: "⚖️ 平",
        category: "工作",
        desc: "無風無雨的一天，雖然沒有驚人的成就，但也安穩度過。按部就班把手邊的事情完成即可。",
        quote: "「穩紮穩打，才是長遠之計。」"
    },
    {
        typeName: "🌧️ 凶",
        category: "金錢",
        desc: "今天可能會有些意外的花費，像是衝動購物或是弄丟小錢包，請看緊荷包，三思而後行喔！",
        quote: "「財去人安樂，記取教訓下次再賺回來就好。」"
    },
    {
        typeName: "🌪️ 大凶",
        category: "生活",
        desc: "今天可能會覺得諸事不順，常常遇到小麻煩。深呼吸，別讓情緒控制了你，早點回家休息是個好選擇。",
        quote: "「壞運氣就像暴風雨，總有雲淡風輕的時候。」"
    },
    {
        typeName: "🔮 特殊",
        category: "命運",
        desc: "宇宙今天向你傳遞了特殊頻率：相信你的直覺！你心中一直猶豫的那件事，現在就是最好的時機去試試看。",
        quote: "「你是自己命運的唯一寫手。」"
    }
];

// ==========================================
// DOM 元素選取與控制邏輯
// ==========================================
const views = {
    landing: document.getElementById('landing-view'),
    loading: document.getElementById('loading-view'),
    result: document.getElementById('result-view')
};

const elements = {
    drawBtn: document.getElementById('draw-btn'),
    retryBtn: document.getElementById('retry-btn'),
    type: document.getElementById('fortune-type'),
    category: document.getElementById('fortune-category'),
    desc: document.getElementById('fortune-desc'),
    quote: document.getElementById('fortune-quote')
};

// 狀態切換函數
function switchView(viewName) {
    // 隱藏所有 view
    Object.values(views).forEach(view => {
        view.classList.remove('active');
        view.classList.add('hidden');
    });
    
    // 顯示目標 view (稍微延遲以觸發 CSS 動畫)
    setTimeout(() => {
        views[viewName].classList.remove('hidden');
        views[viewName].classList.add('active');
    }, 20); 
}

// 抽取運勢邏輯
function drawFortune() {
    // 進入占卜(載入中)畫面
    switchView('loading');
    
    // 模擬抽籤的懸念感 (等待 2 秒)
    setTimeout(() => {
        // 隨機抽取結果
        const randomIndex = Math.floor(Math.random() * fortuneData.length);
        const result = fortuneData[randomIndex];
        
        // 更新 UI 文字
        elements.type.textContent = result.typeName;
        elements.category.textContent = result.category;
        elements.desc.textContent = result.desc;
        elements.quote.textContent = result.quote;
        
        // 進入結果畫面
        switchView('result');
        
        // 觸發星光特效
        createBurst();
    }, 2000);
}

// 綁定按鈕事件
elements.drawBtn.addEventListener('click', drawFortune);

elements.retryBtn.addEventListener('click', () => {
    switchView('landing');
});

// ==========================================
// Canvas 背景星星飄落特效 (選擇性增添趣味)
// ==========================================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', initCanvas);
initCanvas();

class Particle {
    constructor(x, y, isBurst = false) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.1;
        this.speedY = isBurst ? (Math.random() * 6 - 3) : (Math.random() * 0.5 + 0.1);
        this.speedX = isBurst ? (Math.random() * 6 - 3) : (Math.random() * 0.4 - 0.2);
        this.color = `rgba(255, 215, 0, ${Math.random() * 0.5 + 0.2})`; // 金色星光
        this.life = isBurst ? 1.0 : -1; // -1 代表永久存在
        this.decay = Math.random() * 0.02 + 0.01;
    }
    
    update() {
        this.y -= this.speedY; // 預設往上飄
        this.x += this.speedX;
        
        // 若超出邊界且為永久星星，從另一側出來
        if (this.life === -1) {
            if (this.y < 0) this.y = canvas.height;
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
        } else {
            // 短暫爆發的星星
            this.life -= this.decay;
        }
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.life === -1 ? this.color : `rgba(255, 215, 0, ${this.life})`;
        ctx.fill();
    }
}

// 建立初始星空
for (let i = 0; i < 50; i++) {
    particles.push(new Particle());
}

// 開啟結果時的星光爆發特效
function createBurst() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    for (let i = 0; i < 30; i++) {
        particles.push(new Particle(centerX, centerY, true));
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        // 刪除壽命結束的星星
        if (particles[i].life !== -1 && particles[i].life <= 0) {
            particles.splice(i, 1);
            i--;
        }
    }
    requestAnimationFrame(animateParticles);
}

animateParticles();

console.log("🔮 神秘星空占卜初始化完成！");
