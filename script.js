document.addEventListener("DOMContentLoaded", () => {
    initClock();
    initGoal();
    initTodo();
    initMemo();
    initDday();     
    initLinks();    
    initCalendar();
    initQuote();
    initWeather();
});

/* --- 실시간 시계 --- */
function initClock() {
    const clockEl = document.getElementById("clock");
    function updateClock() {
        const now = new Date();
        clockEl.innerText = now.toLocaleTimeString('ko-KR', { hour12: false });
    }
    updateClock();
    setInterval(updateClock, 1000);
}

/* --- 오늘의 목표  --- */
function initGoal() {
    const form = document.getElementById("goal-form");
    const input = document.getElementById("goal-input");
    const container = document.getElementById("goal-container");
    const display = document.getElementById("goal-display");
    const editBtn = document.getElementById("goal-edit-btn");

    const savedGoal = localStorage.getItem("myGoal");
    if (savedGoal) showGoal(savedGoal);

    // 저장
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const newGoal = input.value;
        if (!newGoal.trim()) return;
        localStorage.setItem("myGoal", newGoal);
        showGoal(newGoal);
    });

    // 수정 버튼 클릭
    editBtn.addEventListener("click", () => {
        container.style.display = "none";
        form.style.display = "block";
        input.value = display.innerText; 
        input.focus();
    });

    function showGoal(text) {
        form.style.display = "none";
        container.style.display = "flex"; 
        display.innerText = text;
    }
}

/* --- To-Do List --- */
function initTodo() {
    const form = document.getElementById("todo-form");
    const input = document.getElementById("todo-input");
    const list = document.getElementById("todo-list");
    let todos = JSON.parse(localStorage.getItem("myTodos")) || [];

    function saveAndRender() {
        localStorage.setItem("myTodos", JSON.stringify(todos));
        list.innerHTML = "";
        todos.forEach((todo, index) => {
            const li = document.createElement("li");
            if (todo.done) li.classList.add("completed");

            const span = document.createElement("span");
            span.innerText = todo.text;
            span.className = "cursor-pointer";
            span.addEventListener("click", () => {
                todos[index].done = !todos[index].done;
                saveAndRender();
            });

            const delBtn = document.createElement("button");
            delBtn.innerText = "X";
            delBtn.className = "del-btn";
            delBtn.addEventListener("click", () => {
                todos.splice(index, 1);
                saveAndRender();
            });

            li.appendChild(span);
            li.appendChild(delBtn);
            list.appendChild(li);
        });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!input.value.trim()) return;
        todos.push({ text: input.value, done: false });
        input.value = "";
        saveAndRender();
    });

    saveAndRender();
}

/* --- 메모장 --- */
function initMemo() {
    const memoArea = document.getElementById("memo-area");
    const savedMemo = localStorage.getItem("myMemo");
    if (savedMemo) memoArea.value = savedMemo;
    memoArea.addEventListener("input", () => localStorage.setItem("myMemo", memoArea.value));
}

/* --- D-Day 카운터  --- */
function initDday() {
    const dateInput = document.getElementById("d-day-date");
    const titleInput = document.getElementById("d-day-title");
    const addBtn = document.getElementById("d-day-save-btn");
    const list = document.getElementById("d-day-list");

    // 배열로 저장 (예: [{date: "2025-12-25", title: "크리스마스"}, ...])
    let dDays = JSON.parse(localStorage.getItem("myDDays")) || [];

    function saveAndRender() {
        localStorage.setItem("myDDays", JSON.stringify(dDays));
        list.innerHTML = "";
        
        const today = new Date();
        today.setHours(0,0,0,0); // 시간 초기화

        dDays.forEach((item, index) => {
            const target = new Date(item.date);
            target.setHours(0,0,0,0);
            
            const diffTime = target - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            let dText = "";
            if (diffDays === 0) dText = "D-Day";
            else if (diffDays > 0) dText = `D-${diffDays}`;
            else dText = `D+${Math.abs(diffDays)}`;

            // UI 생성
            const li = document.createElement("li");
            li.innerHTML = `
                <span><strong>${item.title}</strong></span>
                <span style="color:${diffDays <= 3 ? 'red' : '#555'}">${dText}</span>
            `;

            // 삭제 버튼
            const delBtn = document.createElement("button");
            delBtn.className = "del-btn";
            delBtn.innerText = "X";
            delBtn.addEventListener("click", () => {
                dDays.splice(index, 1); // 배열에서 삭제
                saveAndRender();
            });

            li.appendChild(delBtn);
            list.appendChild(li);
        });
    }

    addBtn.addEventListener("click", () => {
        if (!dateInput.value || !titleInput.value) {
            alert("날짜와 이름을 모두 입력해주세요.");
            return;
        }
        dDays.push({ date: dateInput.value, title: titleInput.value });
        saveAndRender();
        dateInput.value = "";
        titleInput.value = "";
    });

    saveAndRender();
}

/* --- My 바로가기  --- */
function initLinks() {
    const nameInput = document.getElementById("link-name");
    const urlInput = document.getElementById("link-url");
    const addBtn = document.getElementById("add-link-btn");
    const list = document.getElementById("link-list");

    let links = JSON.parse(localStorage.getItem("myLinks")) || [];

    function saveAndRender() {
        localStorage.setItem("myLinks", JSON.stringify(links));
        list.innerHTML = "";

        links.forEach((link, index) => {
            const li = document.createElement("li");
            
            // 링크 클릭 시 새 창 열기
            const a = document.createElement("a");
            a.href = link.url;
            a.target = "_blank";
            a.innerText = `🔗 ${link.name}`;
            
            // 삭제 버튼
            const delBtn = document.createElement("button");
            delBtn.className = "del-btn";
            delBtn.innerText = "X";
            delBtn.addEventListener("click", () => {
                links.splice(index, 1);
                saveAndRender();
            });

            li.appendChild(a);
            li.appendChild(delBtn);
            list.appendChild(li);
        });
    }

    addBtn.addEventListener("click", () => {
        const name = nameInput.value.trim();
        let url = urlInput.value.trim();

        if (!name || !url) {
            alert("이름과 URL을 모두 입력해주세요!"); 
            return; 
}

        // http가 없으면 붙여주기 
        if (!url.startsWith("http")) {
            url = "https://" + url;
        }

        links.push({ name, url });
        saveAndRender();
        nameInput.value = "";
        urlInput.value = "";
    });

    saveAndRender();
}

/* --- 랜덤 명언 --- */
function initQuote() {
    const quoteDisplay = document.getElementById("quote-display");
    
    const quotes = [
        "멈추지 않는다면 얼마나 천천히 가는지는 중요하지 않습니다. - 공자",
        "인생은 자전거를 타는 것과 같습니다. 균형을 잡으려면 계속 움직여야 합니다. - 아인슈타인",
        "미래를 예측하는 가장 좋은 방법은 미래를 창조하는 것입니다. - 에이브러햄 링컨",
        "실패는 성공으로 가는 길에 있는 잠시 멈추는 정거장일 뿐입니다. - 헨리 포드",
        "천 리 길도 한 걸음부터 시작됩니다. - 노자",
        "우리가 두려워해야 할 유일한 것은 두려움 그 자체입니다. - 루즈벨트",
        "승리하는 자는 포기하지 않고, 포기하는 자는 승리하지 못합니다. - 나폴레옹 힐",
        "가장 큰 위험은 위험 없는 삶을 사는 것입니다. - 스티븐 코비",
        "행동이 모든 성공의 기본 열쇠입니다. - 파블로 피카소",
        "어제와 똑같이 살면서 다른 미래를 기대하는 것은 정신병입니다. - 아인슈타인"
    ];

    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteDisplay.innerText = quotes[randomIndex];
}

/* --- 달력 ---  */
function initCalendar() {
    const title = document.getElementById("calendar-title");
    const body = document.getElementById("calendar-body");
    const prevBtn = document.getElementById("prev-month");
    const nextBtn = document.getElementById("next-month");

    let currentYear = new Date().getFullYear();
    let currentMonth = new Date().getMonth();

    let calendarMemos = JSON.parse(localStorage.getItem("calendarMemos")) || {};

    function renderCalendar(year, month) {
        title.innerText = `${year}년 ${month + 1}월`;
        body.innerHTML = "";

        const firstDay = new Date(year, month, 1).getDay();
        const lastDate = new Date(year, month + 1, 0).getDate();

        let row = document.createElement("tr");

        // 빈 칸
        for (let i = 0; i < firstDay; i++) {
            row.appendChild(document.createElement("td"));
        }

        // 날짜 채우기
        for (let date = 1; date <= lastDate; date++) {
            if (row.children.length === 7) {
                body.appendChild(row);
                row = document.createElement("tr");
            }

            const cell = document.createElement("td");
            const dateKey = `${year}-${month + 1}-${date}`;

            // 날짜 표시
            const dateNum = document.createElement("div");
            dateNum.innerText = date;
            dateNum.style.fontWeight = "bold";
            dateNum.style.marginBottom = "5px";
            cell.appendChild(dateNum);

            // 메모 표시 (입력 중이 아닐 때 보임)
            if (calendarMemos[dateKey]) {
                const memoDiv = document.createElement("div");
                memoDiv.className = "calendar-memo";
                memoDiv.innerText = calendarMemos[dateKey];
                cell.appendChild(memoDiv);
            }

            // [이벤트] 셀 클릭 시 입력 모드 전환
            cell.addEventListener("click", (e) => {
                // 이미 입력창이 떠 있다면 중복 생성 방지
                if (cell.querySelector(".calendar-edit-input")) return;
                // 입력창 클릭 시 이벤트 버블링 방지 (입력창을 클릭했는데 또 입력창을 만들려 하는 것 방지)
                if (e.target.classList.contains("calendar-edit-input")) return;
                // 기존 메모 숨기기
                const existingMemo = cell.querySelector(".calendar-memo");
                if (existingMemo) existingMemo.style.display = "none";
                // 입력창 생성
                const input = document.createElement("input");
                input.type = "text";
                input.className = "calendar-edit-input";
                input.value = calendarMemos[dateKey] || ""; // 기존 내용 불러오기
                input.placeholder = "일정 입력";

                // 입력창을 날짜 아래에 추가
                cell.appendChild(input);
                input.focus(); // 바로 입력 가능하게 포커스

                // 엔터 치거나, 포커스 잃으면 저장
                const save = () => {
                    const val = input.value.trim();
                    if (val === "") {
                        delete calendarMemos[dateKey]; // 내용 없으면 삭제
                    } else {
                        calendarMemos[dateKey] = val; // 저장
                    }
                    localStorage.setItem("calendarMemos", JSON.stringify(calendarMemos));
                    renderCalendar(year, month); 
                };
                // 엔터키 감지
                input.addEventListener("keydown", (k) => {
                    if (k.key === "Enter") {
                        save();
                    }
                });
                // 포커스 잃음(다른 곳 클릭) 감지
                input.addEventListener("blur", () => {
                    save();
                });
            });
            // 오늘 날짜 표시
            const today = new Date();
            if (year === today.getFullYear() && month === today.getMonth() && date === today.getDate()) {
                cell.classList.add("today");
            }

            row.appendChild(cell);
        }
        body.appendChild(row);
    }

    prevBtn.addEventListener("click", () => {
        currentMonth--;
        if (currentMonth < 0) { currentMonth = 11; currentYear--; }
        renderCalendar(currentYear, currentMonth);
    });
    nextBtn.addEventListener("click", () => {
        currentMonth++;
        if (currentMonth > 11) { currentMonth = 0; currentYear++; }
        renderCalendar(currentYear, currentMonth);
    });

    renderCalendar(currentYear, currentMonth);
}



/* --- 날씨 --- */
async function initWeather() {
    const loadingEl = document.getElementById("weather-loading");
    const contentEl = document.getElementById("weather-content");
    const forecastList = document.getElementById("forecast-list");
    const settingBtn = document.getElementById("weather-setting-btn");
    const inputArea = document.getElementById("weather-input-area");
    const cityInput = document.getElementById("city-input");
    const saveBtn = document.getElementById("city-save-btn");

    let savedCity = localStorage.getItem("myCity") || "Seoul";

    async function fetchWeather(city) {
        loadingEl.style.display = "block";
        contentEl.style.display = "none";
        loadingEl.innerText = `${city} 날씨 로딩 중...`;

        try {
            const res = await fetch(`weather.php?city=${city}`);
            const data = await res.json(); // 백엔드에서 데이터 가져옴

            if (data.error) {
                loadingEl.innerText = data.msg;
                return;
            }

            // 현재 날씨 넣기
            document.getElementById("cw-temp").innerText = data.current.temp;     // 예: "5°C"
            document.getElementById("cw-desc").innerText = data.current.desc;     // 예: "맑음"
            document.getElementById("cw-minmax").innerText = data.current.minmax; // 예: "최고 8° / 최저 -2°"

            // 3일 예보 리스트 만들기
            forecastList.innerHTML = ""; 
            
            // PHP에서 받아온 배열을 사용
            data.forecast.forEach(item => {
                const div = document.createElement("div");
                div.className = "forecast-item";
                div.innerHTML = `
                    <div class="forecast-date">${item.dayName}</div>
                    <div class="forecast-desc">${item.desc}</div>
                    <div>${item.temp}</div>
                `;
                forecastList.appendChild(div);
            });

            // 화면 전환
            loadingEl.style.display = "none";
            contentEl.style.display = "block";

        } catch (error) {
            console.error(error);
            loadingEl.innerText = "연결 오류";
        }
    }

    // 초기 실행
    fetchWeather(savedCity);

    // 도시 설정 기능
    settingBtn.addEventListener("click", () => {
        inputArea.style.display = inputArea.style.display === "none" ? "block" : "none";
        if(inputArea.style.display === "block") {
            cityInput.value = savedCity;
            cityInput.focus();
        }
    });

    saveBtn.addEventListener("click", () => {
        const newCity = cityInput.value.trim();
        if (!newCity) return;
        localStorage.setItem("myCity", newCity);
        savedCity = newCity;
        fetchWeather(newCity);
        inputArea.style.display = "none";
    });
    
    cityInput.addEventListener("keydown", (e) => {
        if(e.key === "Enter") saveBtn.click();
    });
}