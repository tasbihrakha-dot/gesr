// =====================================
// GESR - COMPLETE JAVASCRIPT
// =====================================


// =====================================
// MOBILE MENU
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "فتح قائمة التنقل");
            menuToggle.textContent = "☰";
        });
    });
}


// =====================================
// CAREER DNA
// =====================================

const analyzeCareer = document.getElementById("analyzeCareer");
const careerResult = document.getElementById("careerResult");

const careerTypes = {
    tech: {
        title: "المستكشف التقني 💻",
        description: "تميل إلى فهم التكنولوجيا وبناء الأنظمة واستخدام الأدوات الرقمية لحل المشكلات.",
        strengths: [
            "الاهتمام بالتكنولوجيا والأدوات الرقمية",
            "الرغبة في بناء حلول وأنظمة",
            "الاستمتاع بتجربة التقنيات الجديدة"
        ],
        fields: [
            "تطوير البرمجيات وتطبيقات الويب",
            "تطوير تطبيقات الموبايل",
            "الأمن السيبراني",
            "الذكاء الاصطناعي"
        ],
        experiment: "جرّب بناء صفحة ويب بسيطة أو تطبيق صغير يحل مشكلة تواجهك."
    },

    creative: {
        title: "المبتكر الإبداعي 🎨",
        description: "تميل إلى الخيال والتصميم وتوليد الأفكار وصناعة تجارب مختلفة.",
        strengths: [
            "توليد أفكار جديدة",
            "الاهتمام بالتفاصيل البصرية",
            "التفكير خارج الحلول التقليدية"
        ],
        fields: [
            "تصميم UI/UX",
            "التصميم الجرافيكي",
            "صناعة المحتوى والمونتاج",
            "الإعلان والتسويق الإبداعي"
        ],
        experiment: "صمّم فكرة تطبيق أو حملة توعوية، وحاول تحويلها إلى نموذج بصري."
    },

    social: {
        title: "صانع التأثير 🤝",
        description: "تميل إلى فهم الناس والتعاون معهم والمساهمة في تحسين حياتهم.",
        strengths: [
            "التواصل والاستماع للآخرين",
            "التعاون والعمل الجماعي",
            "الاهتمام باحتياجات المجتمع"
        ],
        fields: [
            "إدارة المشروعات",
            "الموارد البشرية",
            "التعليم والتدريب",
            "المبادرات والعمل المجتمعي"
        ],
        experiment: "نظّم مبادرة صغيرة داخل جامعتك لمعالجة مشكلة يواجهها الطلاب."
    },

    analytical: {
        title: "العقل التحليلي 🔍",
        description: "تميل إلى البحث وفهم الأسباب ومقارنة المعلومات والوصول إلى استنتاجات منطقية.",
        strengths: [
            "تحليل المعلومات",
            "البحث عن الأسباب والأنماط",
            "التفكير المنطقي واتخاذ القرارات"
        ],
        fields: [
            "تحليل البيانات",
            "البحث العلمي",
            "اختبار البرمجيات",
            "تحليل الأعمال"
        ],
        experiment: "اختر مشكلة جامعية، واجمع معلومات عنها، وحلل أسبابها واقترح حلولًا مبنية على الأدلة."
    },

    practical: {
        title: "صانع الحلول التطبيقية 🛠️",
        description: "تميل إلى التنفيذ والتجربة وتحويل الأفكار إلى منتجات أو نتائج ملموسة.",
        strengths: [
            "التعلم بالممارسة",
            "تحويل الخطط إلى خطوات عملية",
            "التجربة والتحسين المستمر"
        ],
        fields: [
            "الهندسة والتصميم الصناعي",
            "النمذجة وصناعة المنتجات",
            "التقنيات التطبيقية",
            "إدارة وتنفيذ المشروعات"
        ],
        experiment: "اصنع نموذجًا أوليًا بسيطًا لأداة أو منتج يساعد في حل مشكلة حقيقية."
    }
};


// =====================================
// CAREER PROGRESS
// =====================================

const careerProgressText = document.getElementById("careerProgressText");
const careerProgressPercent = document.getElementById("careerProgressPercent");
const careerProgressFill = document.getElementById("careerProgressFill");

function updateCareerProgress() {
    let answered = 0;

    for (let i = 1; i <= 12; i++) {
        const answer = document.querySelector(
            'input[name="q' + i + '"]:checked'
        );

        if (answer) {
            answered++;
        }
    }

    const percentage = Math.round((answered / 12) * 100);

    if (careerProgressText) {
        careerProgressText.textContent =
            "أجبت عن " + answered + " من 12 سؤالًا";
    }

    if (careerProgressPercent) {
        careerProgressPercent.textContent = percentage + "%";
    }

    if (careerProgressFill) {
        careerProgressFill.style.width = percentage + "%";
    }
}

document.querySelectorAll('.career-question input[type="radio"]').forEach(
    function (input) {
        input.addEventListener("change", function () {
            updateCareerProgress();

            if (careerResult) {
                careerResult.style.display = "none";
                careerResult.textContent = "";
            }
        });
    }
);


// =====================================
// CAREER RESULT HELPERS
// =====================================

function addCareerList(parent, items) {
    const list = document.createElement("ul");

    items.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });

    parent.appendChild(list);
}

function addCareerHeading(parent, text) {
    const heading = document.createElement("h4");
    heading.textContent = text;
    parent.appendChild(heading);
}


// =====================================
// ANALYZE CAREER
// =====================================

if (analyzeCareer && careerResult) {
    analyzeCareer.addEventListener("click", function () {

        const scores = {
            tech: 0,
            creative: 0,
            social: 0,
            analytical: 0,
            practical: 0
        };

        for (let i = 1; i <= 12; i++) {
            const answer = document.querySelector(
                'input[name="q' + i + '"]:checked'
            );

            if (!answer) {
                alert(
                    "لسه فيه أسئلة متجاوبش عليها. جاوب عن الأسئلة الـ 12 علشان نقدر نطلع نتيجتك."
                );

                const firstUnanswered = document.querySelector(
                    '.career-question input[name="q' + i + '"]'
                );

                if (firstUnanswered) {
                    firstUnanswered.closest(".career-question").scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                }

                return;
            }

            if (scores[answer.value] !== undefined) {
                scores[answer.value]++;
            }
        }

        const rankedTypes = Object.keys(scores).sort(function (a, b) {
            return scores[b] - scores[a];
        });

        const firstType = rankedTypes[0];
        const secondType = rankedTypes[1];

        const firstScore = scores[firstType];
        const secondScore = scores[secondType];

        const totalScore = 12;

        const firstPercentage = Math.round(
            (firstScore / totalScore) * 100
        );

        const secondPercentage = Math.round(
            (secondScore / totalScore) * 100
        );

        careerResult.textContent = "";
        careerResult.style.display = "block";

        const title = document.createElement("h3");
        title.textContent = "✨ بصمتك المهنية بدأت تتضح!";
        careerResult.appendChild(title);

        const intro = document.createElement("p");
        intro.textContent =
            "إجاباتك بتوضح مجموعة من الميول والاهتمامات. دي قراءة استرشادية تساعدك تبدأ الاستكشاف، مش حكم نهائي على مستقبلك.";
        careerResult.appendChild(intro);

        addCareerHeading(careerResult, "النمط الأقرب ليك");

        const mainProfile = document.createElement("h3");
        mainProfile.textContent = careerTypes[firstType].title;
        careerResult.appendChild(mainProfile);

        const mainDescription = document.createElement("p");
        mainDescription.textContent = careerTypes[firstType].description;
        careerResult.appendChild(mainDescription);

        const mainScore = document.createElement("p");
        mainScore.textContent =
            "مؤشر ظهور هذا النمط في إجاباتك: " + firstPercentage + "%";
        careerResult.appendChild(mainScore);

        addCareerHeading(careerResult, "نمط آخر ظاهر في إجاباتك");

        const secondaryProfile = document.createElement("p");
        secondaryProfile.textContent =
            careerTypes[secondType].title +
            " — " +
            careerTypes[secondType].description;

        careerResult.appendChild(secondaryProfile);

        const secondaryScore = document.createElement("p");
        secondaryScore.textContent =
            "مؤشر هذا النمط: " + secondPercentage + "%";
        careerResult.appendChild(secondaryScore);

        addCareerHeading(careerResult, "نقاط قوة تستحق التطوير");

        addCareerList(
            careerResult,
            careerTypes[firstType].strengths
        );

        addCareerHeading(careerResult, "مجالات تستحق الاستكشاف");

        const fields = careerTypes[firstType].fields.concat(
            careerTypes[secondType].fields.slice(0, 2)
        );

        const uniqueFields = [];

        fields.forEach(function (field) {
            if (!uniqueFields.includes(field)) {
                uniqueFields.push(field);
            }
        });

        addCareerList(careerResult, uniqueFields);

        addCareerHeading(careerResult, "تجربتك العملية الأولى");

        const experiment = document.createElement("p");
        experiment.textContent = careerTypes[firstType].experiment;
        careerResult.appendChild(experiment);
        // =====================================
// SAVE CAREER PROFILE FOR COMPASS
// =====================================

const careerProfile = {
    firstType: firstType,
    secondType: secondType,

    scores: scores,

    firstScore: firstScore,
    secondScore: secondScore,

    firstPercentage: firstPercentage,
    secondPercentage: secondPercentage,

    mainTitle: careerTypes[firstType].title,
    mainDescription: careerTypes[firstType].description,

    secondaryTitle: careerTypes[secondType].title,
    secondaryDescription: careerTypes[secondType].description,

    strengths: careerTypes[firstType].strengths,
    fields: uniqueFields,

    experiment: experiment.textContent,

    completedAt: new Date().toISOString()
};

try {
    localStorage.setItem(
        "gesrCareerProfile",
        JSON.stringify(careerProfile)
    );
} catch (error) {
    console.error("تعذر حفظ البصمة المهنية:", error);
}

        const note = document.createElement("div");
        note.className = "career-result-note";

        note.textContent =
            "رسالة جسر ليك: مش لازم تختار مستقبلك كله النهارده. جرّب، اتعلم، وراقب الأنشطة اللي بتستمتع بيها فعلًا. اكتشاف نفسك رحلة مستمرة.";

        careerResult.appendChild(note);

        careerResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}


// =====================================
// SAVE IDEAS
// =====================================

const storageKey = "gesrIdeas";

function getSavedIdeas() {
    try {
        const ideas = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );

        return Array.isArray(ideas) ? ideas : [];

    } catch (error) {
        return [];
    }
}

function saveIdeas(ideas) {
    localStorage.setItem(storageKey, JSON.stringify(ideas));
}


// =====================================
// DISPLAY SAVED IDEAS
// =====================================

const ideaWorkspace = document.getElementById("ideaWorkspace");

let savedIdeasSection = null;

if (ideaWorkspace) {
    savedIdeasSection = document.createElement("section");
    savedIdeasSection.className = "saved-ideas-section";

    const heading = document.createElement("h2");
    heading.textContent = "أفكاري المحفوظة 💡";

    const description = document.createElement("p");
    description.textContent = "هنا هتلاقي كل الأفكار اللي قدمتيها.";

    const ideasContainer = document.createElement("div");
    ideasContainer.className = "saved-ideas-container";
    ideasContainer.id = "savedIdeasContainer";

    savedIdeasSection.appendChild(heading);
    savedIdeasSection.appendChild(description);
    savedIdeasSection.appendChild(ideasContainer);

    ideaWorkspace.insertAdjacentElement(
        "afterend",
        savedIdeasSection
    );
}

function displaySavedIdeas() {
    const ideasContainer = document.getElementById(
        "savedIdeasContainer"
    );

    if (!ideasContainer) {
        return;
    }

    ideasContainer.textContent = "";

    const ideas = getSavedIdeas();

    if (ideas.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            "لسه مفيش أفكار محفوظة. ابدئي بأول فكرة ليكي! ✨";

        emptyMessage.className = "empty-ideas";

        ideasContainer.appendChild(emptyMessage);
        return;
    }

    ideas.forEach(function (idea, index) {
        const card = document.createElement("div");
        card.className = "saved-idea-card";

        const title = document.createElement("h3");
        title.textContent = idea.title;

        const problem = document.createElement("p");
        problem.textContent = "التحدي: " + idea.problem;

        const description = document.createElement("p");
        description.textContent = idea.description;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "حذف الفكرة 🗑️";
        deleteButton.className = "delete-idea-button";

        deleteButton.addEventListener("click", function () {
            const updatedIdeas = getSavedIdeas();

            updatedIdeas.splice(index, 1);

            try {
                saveIdeas(updatedIdeas);
                displaySavedIdeas();
                createSlidePath();

            } catch (error) {
                alert("تعذر حذف الفكرة. حاولي مرة أخرى.");
            }
        });

        card.appendChild(title);
        card.appendChild(problem);
        card.appendChild(description);
        card.appendChild(deleteButton);

        ideasContainer.appendChild(card);
    });
}


// =====================================
// REAL PROBLEM CHALLENGE
// =====================================

const challengeButtons = document.querySelectorAll(
    ".challenge-button"
);

const selectedProblem = document.getElementById("selectedProblem");
const ideaForm = document.getElementById("ideaForm");
const ideaResult = document.getElementById("ideaResult");

let currentProblem = "";

challengeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        currentProblem = button.getAttribute("data-problem");

        if (selectedProblem) {
            selectedProblem.textContent = currentProblem;
        }

        if (ideaResult) {
            ideaResult.textContent = "";
        }

        if (ideaWorkspace) {
            ideaWorkspace.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    });
});


// =====================================
// SUBMIT AND SAVE IDEA
// =====================================

if (ideaForm) {
    ideaForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (currentProblem === "") {
            alert("اختاري تحديًا من التحديات الموجودة بالأعلى أولاً.");
            return;
        }

        const titleInput = document.getElementById("ideaTitle");

        const descriptionInput = document.getElementById(
            "ideaDescription"
        );

        const ideaTitle = titleInput.value.trim();
        const ideaDescription = descriptionInput.value.trim();

        if (ideaTitle === "" || ideaDescription === "") {
            alert("من فضلك اكتبي اسم الفكرة ووصفها.");
            return;
        }

        const newIdea = {
            title: ideaTitle,
            description: ideaDescription,
            problem: currentProblem
        };

        const ideas = getSavedIdeas();

        ideas.push(newIdea);

        try {
            saveIdeas(ideas);

        } catch (error) {
            alert("تعذر حفظ الفكرة. تأكدي من إعدادات المتصفح.");
            return;
        }

        if (ideaResult) {
            ideaResult.textContent =
                "🎉 تم تقديم فكرتك وحفظها بنجاح!\n\n" +
                "التحدي المختار:\n" +
                currentProblem + "\n\n" +
                "اسم الفكرة:\n" +
                ideaTitle + "\n\n" +
                "وصف الحل:\n" +
                ideaDescription;

            ideaResult.style.display = "block";
            ideaResult.style.whiteSpace = "pre-line";
        }

        displaySavedIdeas();

        if (savedIdeasSection) {
            savedIdeasSection.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

        ideaForm.reset();
        createSlidePath();
    });
}



// =====================================
// LOAD SAVED IDEAS
// =====================================

displaySavedIdeas();


// =====================================
// GESR LIGHT / DARK MODE
// =====================================

(function () {
    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    const themeButton = document.createElement("button");

    themeButton.type = "button";
    themeButton.className = "theme-toggle";
    themeButton.setAttribute("aria-label", "تغيير الوضع");
    themeButton.setAttribute("aria-pressed", "false");

    const menuButton = document.getElementById("menuToggle");

    if (menuButton) {
        navbar.insertBefore(themeButton, menuButton);
    } else {
        navbar.appendChild(themeButton);
    }

    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("gesrTheme") || "light";
    } catch (error) {
        savedTheme = "light";
    }

    function applyTheme(theme) {
        const isDark = theme === "dark";

        document.body.classList.toggle("dark-mode", isDark);

        themeButton.textContent = isDark
            ? "☀️ الوضع الفاتح"
            : "🌙 الوضع الداكن";

        themeButton.setAttribute("aria-pressed", String(isDark));
    }

    applyTheme(savedTheme);

    themeButton.addEventListener("click", function () {
        const isDark = document.body.classList.contains("dark-mode");
        const newTheme = isDark ? "light" : "dark";

        applyTheme(newTheme);

        try {
            localStorage.setItem("gesrTheme", newTheme);
        } catch (error) {
            // Theme still works if local storage is unavailable
        }
    });
})();


// =====================================
// GESR - OPPORTUNITIES CENTER
// مركز فرص جسر
// =====================================

(function () {
    const opportunitiesGrid = document.getElementById("opportunitiesGrid");
    const opportunitiesEmpty = document.getElementById("opportunitiesEmpty");

    const shareButton = document.getElementById("openShareOpportunity");
    const sharePanel = document.getElementById("shareOpportunityPanel");
    const shareForm = document.getElementById("shareOpportunityForm");
    const closeShareButton = document.getElementById("closeShareOpportunity");
    const shareMessage = document.getElementById("shareOpportunityMessage");

    const savedButton = document.getElementById("showSavedOpportunities");
    const applicationsButton = document.getElementById("showMyApplications");

    const opportunitiesKey = "gesrOpportunities";
    const pendingKey = "gesrPendingOpportunities";
    const savedKey = "gesrSavedOpportunities";
    const applicationsKey = "gesrOpportunityApplications";

    let currentFilter = "all";
    let currentView = "all";

    // =====================================
    // STORAGE
    // =====================================

    function readStorage(key) {
        try {
            const data = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(data) ? data : [];
        } catch (error) {
            return [];
        }
    }

    function writeStorage(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    function getOpportunities() {
        return readStorage(opportunitiesKey);
    }

    function getSavedOpportunities() {
        return readStorage(savedKey);
    }

    function getApplications() {
        return readStorage(applicationsKey);
    }

    // =====================================
    // EMPTY STATE
    // =====================================

    function clearOpportunityCards() {
        if (!opportunitiesGrid) return;

        opportunitiesGrid.querySelectorAll(
            ".opportunity-card, .opportunity-empty-message"
        ).forEach(function (element) {
            element.remove();
        });

        if (opportunitiesEmpty) {
            opportunitiesEmpty.hidden = true;
            opportunitiesEmpty.style.display = "none";
        }
    }

    function showEmptyMessage(message) {
        if (!opportunitiesGrid) return;

        if (opportunitiesEmpty) {
            opportunitiesEmpty.textContent = message;
            opportunitiesEmpty.hidden = false;
            opportunitiesEmpty.style.display = "block";

            // لو عنصر الرسالة اتحذف أو كان خارج الشبكة، نرجعه
            if (opportunitiesEmpty.parentElement !== opportunitiesGrid) {
                opportunitiesGrid.appendChild(opportunitiesEmpty);
            }

        } else {
            const empty = document.createElement("p");
            empty.className = "opportunity-empty-message";
            empty.textContent = message;
            opportunitiesGrid.appendChild(empty);
        }
    }

    function hideEmptyMessage() {
        if (opportunitiesEmpty) {
            opportunitiesEmpty.hidden = true;
            opportunitiesEmpty.style.display = "none";
        }

        const dynamicEmpty = opportunitiesGrid
            ? opportunitiesGrid.querySelector(".opportunity-empty-message")
            : null;

        if (dynamicEmpty) {
            dynamicEmpty.remove();
        }
    }

    // =====================================
    // SHARE FORM
    // =====================================

    function showMessage(message, isError) {
        if (!shareMessage) return;

        shareMessage.textContent = message;
        shareMessage.style.display = "block";
        shareMessage.style.color = isError ? "#dc2626" : "#059669";
    }

    function hideSharePanel() {
        if (sharePanel) {
            sharePanel.hidden = true;
        }

        if (shareMessage) {
            shareMessage.textContent = "";
            shareMessage.style.display = "none";
        }
    }

    if (shareButton && sharePanel) {
        shareButton.addEventListener("click", function () {
            sharePanel.hidden = false;

            sharePanel.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }

    if (closeShareButton) {
        closeShareButton.addEventListener("click", hideSharePanel);
    }

    // =====================================
    // CREATE OPPORTUNITY CARD
    // =====================================

    function createOpportunityElement(opportunity, isSavedView) {
        const card = document.createElement("article");
        card.className = "opportunity-card";

        const categoryNames = {
            training: "تدريب",
            scholarship: "منحة وبرنامج",
            projects: "مشروع",
            competitions: "مسابقة وهاكاثون"
        };

        const category = document.createElement("span");
        category.className = "opportunity-category";
        category.textContent =
            categoryNames[opportunity.category] || "فرصة";

        const title = document.createElement("h3");
        title.textContent = opportunity.title;

        const description = document.createElement("p");
        description.textContent = opportunity.description;

        card.appendChild(category);
        card.appendChild(title);
        card.appendChild(description);

        if (opportunity.deadline) {
            const deadline = document.createElement("p");
            deadline.className = "opportunity-deadline";
            deadline.textContent =
                "آخر موعد للتقديم: " + opportunity.deadline;

            card.appendChild(deadline);
        }

        const actions = document.createElement("div");
        actions.className = "opportunity-card-actions";

        if (opportunity.link) {
            const link = document.createElement("a");

            link.href = opportunity.link;
            link.textContent = "عرض تفاصيل الفرصة";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "opportunity-link";

            actions.appendChild(link);
        }

        const saveButton = document.createElement("button");

        saveButton.type = "button";
        saveButton.textContent = isSavedView
            ? "إزالة من المحفوظات"
            : "حفظ الفرصة";

        saveButton.className = "save-opportunity-button";

        saveButton.addEventListener("click", function () {
            const saved = getSavedOpportunities();

            const exists = saved.some(function (item) {
                return item.id === opportunity.id;
            });

            try {
                if (exists) {
                    const updated = saved.filter(function (item) {
                        return item.id !== opportunity.id;
                    });

                    writeStorage(savedKey, updated);
                } else {
                    saved.push(opportunity);
                    writeStorage(savedKey, saved);
                }

                if (currentView === "saved") {
                    displaySavedOpportunities();
                } else {
                    displayOpportunities();
                }
            } catch (error) {
                alert("تعذر تحديث المحفوظات. حاولي مرة أخرى.");
            }
        });

        actions.appendChild(saveButton);

        if (!isSavedView) {
            const applyButton = document.createElement("button");

            applyButton.type = "button";
            applyButton.textContent = "متابعة التقديم";
            applyButton.className = "track-opportunity-button";

            applyButton.addEventListener("click", function () {
                showApplicationStatus(opportunity);
            });

            actions.appendChild(applyButton);
        }

        card.appendChild(actions);

        return card;
    }

    // =====================================
    // DISPLAY ALL OPPORTUNITIES
    // =====================================

    function displayOpportunities() {
        if (!opportunitiesGrid) return;

        currentView = "all";

        clearOpportunityCards();

        const opportunities = getOpportunities();

        const filtered = opportunities.filter(function (opportunity) {
            return currentFilter === "all" ||
                opportunity.category === currentFilter;
        });

        if (filtered.length === 0) {
            showEmptyMessage(
                "لا توجد فرص منشورة في هذا التصنيف حاليًا."
            );
            return;
        }

        hideEmptyMessage();

        filtered.forEach(function (opportunity) {
            opportunitiesGrid.appendChild(
                createOpportunityElement(opportunity, false)
            );
        });
    }

    // =====================================
    // DISPLAY SAVED OPPORTUNITIES
    // =====================================

    function displaySavedOpportunities() {
        if (!opportunitiesGrid) return;

        currentView = "saved";

        clearOpportunityCards();

        const saved = getSavedOpportunities();

        if (saved.length === 0) {
            showEmptyMessage(
                "لسه مفيش فرص محفوظة. احفظي أول فرصة تعجبك! 💜"
            );
            return;
        }

        hideEmptyMessage();

        saved.forEach(function (opportunity) {
            opportunitiesGrid.appendChild(
                createOpportunityElement(opportunity, true)
            );
        });
    }

    // =====================================
    // APPLICATION STATUS
    // =====================================

    function showApplicationStatus(opportunity) {
        const applications = getApplications();

        const application = applications.find(function (item) {
            return item.opportunityId === opportunity.id;
        });

        const statuses = [
            "لم أبدأ",
            "أجهز للتقديم",
            "قدمت",
            "تم القبول",
            "لم يتم القبول"
        ];

        const currentStatus = application
            ? application.status
            : "لم أبدأ";

        const selectedStatus = prompt(
            "اختاري حالة التقديم:\n" +
            statuses.map(function (status, index) {
                return (index + 1) + "- " + status;
            }).join("\n"),
            String(statuses.indexOf(currentStatus) + 1)
        );

        if (selectedStatus === null) return;

        const statusIndex = Number(selectedStatus) - 1;

        if (
            !Number.isInteger(statusIndex) ||
            statusIndex < 0 ||
            statusIndex >= statuses.length
        ) {
            alert("اختيار غير صحيح. حاولي مرة أخرى.");
            return;
        }

        try {
            const updatedApplications = getApplications();

            const existingIndex = updatedApplications.findIndex(
                function (item) {
                    return item.opportunityId === opportunity.id;
                }
            );

            if (existingIndex !== -1) {
                updatedApplications[existingIndex].status =
                    statuses[statusIndex];
            } else {
                updatedApplications.push({
                    opportunityId: opportunity.id,
                    title: opportunity.title,
                    status: statuses[statusIndex]
                });
            }

            writeStorage(applicationsKey, updatedApplications);

            alert("تم تحديث حالة التقديم بنجاح.");

            if (currentView === "applications") {
                displayMyApplications();
            }
        } catch (error) {
            alert("تعذر حفظ حالة التقديم.");
        }
    }

    // =====================================
    // DISPLAY MY APPLICATIONS
    // =====================================

    function displayMyApplications() {
        if (!opportunitiesGrid) return;

        currentView = "applications";

        clearOpportunityCards();

        const applications = getApplications();

        if (applications.length === 0) {
            showEmptyMessage(
                "لسه مفيش فرص بتتابعي التقديم عليها. اختاري فرصة وابدئي رحلتك! ✨"
            );
            return;
        }

        hideEmptyMessage();

        applications.forEach(function (application) {
            const card = document.createElement("article");
            card.className = "opportunity-card";

            const title = document.createElement("h3");
            title.textContent = application.title;

            const status = document.createElement("p");
            status.textContent =
                "حالة التقديم: " + application.status;

            card.appendChild(title);
            card.appendChild(status);

            const editButton = document.createElement("button");

            editButton.type = "button";
            editButton.textContent = "تحديث الحالة";
            editButton.className = "track-opportunity-button";

            editButton.addEventListener("click", function () {
                const opportunity = getOpportunities().find(
                    function (item) {
                        return item.id === application.opportunityId;
                    }
                );

                if (opportunity) {
                    showApplicationStatus(opportunity);
                } else {
                    alert(
                        "الفرصة الأصلية لم تعد موجودة في قائمة الفرص."
                    );
                }
            });

            card.appendChild(editButton);
            opportunitiesGrid.appendChild(card);
        });
    }

    // =====================================
    // FILTER BUTTONS
    // =====================================

    document.querySelectorAll("[data-filter]").forEach(function (button) {
        button.addEventListener("click", function () {
            currentFilter =
                button.getAttribute("data-filter") || "all";

            document.querySelectorAll("[data-filter]").forEach(
                function (item) {
                    item.classList.remove("active");
                }
            );

            button.classList.add("active");

            displayOpportunities();
        });
    });

    // =====================================
    // SHARE NEW OPPORTUNITY
    // =====================================

    if (shareForm) {
        shareForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const titleInput =
                document.getElementById("newOpportunityTitle");

            const categoryInput =
                document.getElementById("newOpportunityCategory");

            const descriptionInput =
                document.getElementById("newOpportunityDescription");

            const deadlineInput =
                document.getElementById("newOpportunityDeadline");

            const linkInput =
                document.getElementById("newOpportunityLink");

            if (!titleInput || !categoryInput || !descriptionInput) {
                showMessage("توجد مشكلة في حقول النموذج.", true);
                return;
            }

            const title = titleInput.value.trim();
            const category = categoryInput.value;
            const description = descriptionInput.value.trim();

            const deadline = deadlineInput
                ? deadlineInput.value
                : "";

            const link = linkInput
                ? linkInput.value.trim()
                : "";

            if (!title || !category || !description) {
                showMessage("من فضلك املئي البيانات المطلوبة.", true);
                return;
            }

            if (link) {
                try {
                    const parsedLink = new URL(link);

                    if (
                        parsedLink.protocol !== "https:" &&
                        parsedLink.protocol !== "http:"
                    ) {
                        showMessage("رابط الفرصة غير صالح.", true);
                        return;
                    }
                } catch (error) {
                    showMessage(
                        "من فضلك اكتبي رابطًا صحيحًا يبدأ بـ https أو http.",
                        true
                    );
                    return;
                }
            }

            const newOpportunity = {
                id: "opportunity-" + Date.now(),
                title: title,
                category: category,
                description: description,
                deadline: deadline,
                link: link,
                submittedAt: new Date().toISOString()
            };

            try {
                const pending = readStorage(pendingKey);

                pending.push(newOpportunity);

                writeStorage(pendingKey, pending);

                showMessage(
                    "تم إرسال الفرصة للمراجعة. لن تظهر ضمن الفرص المنشورة إلا بعد اعتمادها من الإدارة.",
                    false
                );

                shareForm.reset();
            } catch (error) {
                showMessage(
                    "تعذر إرسال الفرصة. حاولي مرة أخرى.",
                    true
                );
            }
        });
    }

    // =====================================
    // SAVED BUTTON
    // =====================================

    if (savedButton) {
        savedButton.disabled = false;
        savedButton.textContent = "عرض المحفوظات";

        savedButton.addEventListener("click", function () {
            displaySavedOpportunities();

            if (opportunitiesGrid) {
                opportunitiesGrid.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        });
    }

    // =====================================
    // APPLICATIONS BUTTON
    // =====================================

    if (applicationsButton) {
        applicationsButton.disabled = false;
        applicationsButton.textContent = "عرض طلبات التقديم";

        applicationsButton.addEventListener("click", function () {
            displayMyApplications();

            if (opportunitiesGrid) {
                opportunitiesGrid.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        });
    }

    // =====================================
    // INITIAL DISPLAY
    // =====================================

    displayOpportunities();

})();


// =====================================
// GESR - DEMO OPPORTUNITIES
// فرص تجريبية لمركز جسر
// =====================================

(function () {
    const opportunitiesKey = "gesrOpportunities";

    let opportunities = [];

    try {
        opportunities = JSON.parse(
            localStorage.getItem(opportunitiesKey) || "[]"
        );

        if (!Array.isArray(opportunities)) {
            opportunities = [];
        }
    } catch (error) {
        opportunities = [];
    }

    // إضافة الفرص التجريبية لو القائمة فاضية فقط
    if (opportunities.length === 0) {
        const demoOpportunities = [
            {
                id: "demo-training",
                title: "تدريب تطوير الويب",
                category: "training",
                description: "تدريب تجريبي للمبتدئين للتعرف على HTML وCSS وJavaScript وتطبيق أساسيات بناء صفحات الويب.",
                link: "",
                isDemo: true
            },
            {
                id: "demo-scholarship",
                title: "برنامج تطوير المهارات",
                category: "scholarship",
                description: "برنامج تجريبي لتنمية المهارات الشخصية والتقنية والتعرف على مسارات التعلم المختلفة.",
                link: "",
                isDemo: true
            },
            {
                id: "demo-project",
                title: "مشروع ابتكار طلابي",
                category: "projects",
                description: "فرصة تجريبية لتكوين فريق طلابي وتحويل فكرة مبتكرة إلى نموذج أولي قابل للتجربة.",
                link: "",
                isDemo: true
            },
            {
                id: "demo-competition",
                title: "تحدٍّ تجريبي لتقديم أفكار وحلول إبداعية لمشكلات حقيقية داخل المجتمع الجامعي.",
                category: "competitions",
                description: "تحدٍّ تجريبي لتقديم أفكار وحلول إبداعية لمشكلات حقيقية داخل المجتمع الجامعي.",
                link: "",
                isDemo: true
            }
        ];

        localStorage.setItem(
            opportunitiesKey,
            JSON.stringify(demoOpportunities)
        );

        window.location.reload();
        return;
    }

    // إضافة شارة توضح أن البطاقات أمثلة تجريبية
    function addDemoBadges() {
        const cards = document.querySelectorAll(
            "#opportunitiesGrid .opportunity-card"
        );

        cards.forEach(function (card) {
            const title = card.querySelector("h3");

            if (!title) return;

            const isDemo = [
                "تدريب تطوير الويب",
                "برنامج تطوير المهارات",
                "مشروع ابتكار طلابي",
                "تحدي الابتكار الجامعي"
            ].includes(title.textContent.trim());

            if (!isDemo || card.querySelector(".opportunity-demo-badge")) {
                return;
            }

            const badge = document.createElement("span");

            badge.className = "opportunity-demo-badge";
            badge.textContent = "نموذج تجريبي";

            badge.style.display = "inline-block";
            badge.style.width = "fit-content";
            badge.style.padding = "5px 12px";
            badge.style.marginBottom = "12px";
            badge.style.borderRadius = "20px";
            badge.style.background = "#e0f2fe";
            badge.style.color = "#0369a1";
            badge.style.fontSize = "12px";
            badge.style.fontWeight = "bold";

            card.insertBefore(badge, card.firstChild);
        });
    }

    const grid = document.getElementById("opportunitiesGrid");

    if (grid) {
        addDemoBadges();

        const observer = new MutationObserver(function () {
            addDemoBadges();
        });

        observer.observe(grid, {
            childList: true,
            subtree: true
        });
    }
})();
/* =====================================
   GESR ACCESSIBILITY TOGGLE
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const accessibilityToggle =
        document.getElementById("accessibilityToggle");

    const accessibilityPanel =
        document.getElementById("accessibilityPanel");

    if (!accessibilityToggle || !accessibilityPanel) {
        return;
    }

    accessibilityToggle.addEventListener("click", function () {

        accessibilityPanel.hidden = !accessibilityPanel.hidden;

        accessibilityToggle.setAttribute(
            "aria-expanded",
            String(!accessibilityPanel.hidden)
        );

    });

});
/* تكبير وتصغير الخط */

document.addEventListener("DOMContentLoaded", function () {

    const increaseFontButton = document.getElementById("increaseFont");
    const decreaseFontButton = document.getElementById("decreaseFont");

    let zoomLevel = 1;

    if (increaseFontButton) {
        increaseFontButton.addEventListener("click", function () {

            if (zoomLevel < 1.5) {
                zoomLevel = Math.min(1.5, zoomLevel + 0.1);
                document.body.style.zoom = zoomLevel;
            }

        });
    }

    if (decreaseFontButton) {
        decreaseFontButton.addEventListener("click", function () {

            if (zoomLevel > 1) {
                zoomLevel = Math.max(1, zoomLevel - 0.1);
                document.body.style.zoom = zoomLevel;
            }

        });
    }

});


/* HIGH CONTRAST TOGGLE */

document.addEventListener("DOMContentLoaded", function () {

    const highContrastButton = document.getElementById("highContrast");

    if (highContrastButton) {

        highContrastButton.addEventListener("click", function () {

            document.body.classList.toggle("high-contrast");

        });

    }

});
/* REDUCE MOTION TOGGLE */

document.addEventListener("DOMContentLoaded", function () {

    const reduceMotionButton = document.getElementById("reduceMotion");

    if (reduceMotionButton) {

        reduceMotionButton.addEventListener("click", function () {

            document.body.classList.toggle("reduce-motion");

        });

    }

});
/* TEXT TO SPEECH ACCESSIBILITY */

document.addEventListener("DOMContentLoaded", function () {

    const readTextButton = document.getElementById("readText");

    if (readTextButton) {

        readTextButton.addEventListener("click", function () {

            const selectedText = window.getSelection().toString().trim();

            if (selectedText === "") {
                alert("من فضلك حددي النص الذي تريدين سماعه أولاً.");
                return;
            }

            window.speechSynthesis.cancel();

            const speech = new SpeechSynthesisUtterance(selectedText);

            speech.lang = "ar-EG";
            speech.rate = 1;

            window.speechSynthesis.speak(speech);

        });

    }

});
/* STOP TEXT TO SPEECH */

document.addEventListener("DOMContentLoaded", function () {

    const stopReadingButton = document.getElementById("stopReading");

    if (stopReadingButton) {

        stopReadingButton.addEventListener("click", function () {

            window.speechSynthesis.cancel();

        });

    }

});