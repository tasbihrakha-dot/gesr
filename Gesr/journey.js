// =====================================
// GESR - JOURNEY STATIONS
// ربط محطات الرحلة بالإنجازات
// =====================================

(function () {
    "use strict";

    const journey = document.getElementById("journey");
    const path = document.querySelector(".journey-path");
    const robot = document.getElementById("journeyRobot");

    if (!journey || !path || !robot) return;

    const stations = Array.from(
        journey.querySelectorAll(".journey-station")
    );

    const infoLabel = document.getElementById("journeyInfoLabel");
    const infoTitle = document.getElementById("journeyInfoTitle");
    const infoDescription = document.getElementById(
        "journeyInfoDescription"
    );
    const infoLink = document.getElementById("journeyInfoLink");

    const progressKey = "gesrJourneyProgress";

    const stationData = [
        {
            label: "STATION 01",
            title: "اكتشف نفسك 🔍",
            description: "ابدأ رحلتك بالتعرف على قدراتك واهتماماتك من خلال اختبار البصمة المهنية.",
            link: "#skills",
            button: "ابدأ الاكتشاف ←"
        },
        {
            label: "STATION 02",
            title: "اختر تحديك 🎯",
            description: "اكتشف المشكلات الحقيقية واختر مشكلة تستحق أن تجد لها حلًا.",
            link: "#challenges",
            button: "اكتشف التحديات ←"
        },
        {
            label: "STATION 03",
            title: "ابتكر الحل 💡",
            description: "حوّل المشكلة إلى ابتكار، وحدد المستفيدين والحل وخطة الاختبار.",
            link: "#ideaWorkspace",
            button: "ابدأ الابتكار ←"
        },
        {
            label: "STATION 04",
            title: "وثّق إنجازك 🏆",
            description: "راجع ابتكارك واحفظ إنجازك في قسم أفكارك المحفوظة.",
            link: "#savedIdeasContainer",
            button: "شاهد أفكارك ←"
        },
        {
            label: "STATION 05",
            title: "انطلق للفرص 🚀",
            description: "استكشف فرص التدريب والمنح والمشروعات والمسابقات، وابدأ خطوتك التالية.",
            link: "#opportunities",
            button: "اكتشف الفرص ←"
        }
    ];

    // ---------------------------------
    // LOAD PROGRESS
    // ---------------------------------

    function loadProgress() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(progressKey) || "null"
            );

            if (
                Array.isArray(saved) &&
                saved.length === 5
            ) {
                return saved.map(function (value) {
                    return value === true;
                });
            }
        } catch (error) {
            // Start with fresh progress
        }

        return [false, false, false, false, false];
    }

    let completed = loadProgress();

    function saveProgress() {
        try {
            localStorage.setItem(
                progressKey,
                JSON.stringify(completed)
            );
        } catch (error) {
            console.warn("تعذر حفظ تقدم رحلة جسر.");
        }
    }

    // ---------------------------------
    // FIND CURRENT STATION
    // ---------------------------------

    function getActiveStation() {
        const index = completed.indexOf(false);

        return index === -1 ? 4 : index;
    }

    // ---------------------------------
    // UPDATE ROBOT POSITION
    // ---------------------------------

    function moveRobot(index) {
        const station = stations[index];

        if (!station) return;

        const pathRect = path.getBoundingClientRect();
        const stationRect = station.getBoundingClientRect();

        const robotWidth = robot.offsetWidth;
        const robotHeight = robot.offsetHeight;

        const centerX =
            stationRect.left -
            pathRect.left +
            stationRect.width / 2;

        const centerY =
            stationRect.top -
            pathRect.top +
            stationRect.height / 2;

        const rightPosition =
            pathRect.width -
            centerX -
            robotWidth / 2;

        const topPosition =
            centerY -
            robotHeight / 2;

        robot.style.left = "auto";
        robot.style.right = rightPosition + "px";
        robot.style.top = topPosition + "px";
    }

    // ---------------------------------
    // UPDATE STATION INFORMATION
    // ---------------------------------

    function updateInformation(index) {
        const data = stationData[index];

        if (!data) return;

        if (infoLabel) {
            infoLabel.textContent = data.label;
        }

        if (infoTitle) {
            infoTitle.textContent = data.title;
        }

        if (infoDescription) {
            infoDescription.textContent = data.description;
        }

        if (infoLink) {
            infoLink.href = data.link;
            infoLink.textContent = data.button;
        }
    }

    // ---------------------------------
    // UPDATE ALL STATIONS
    // ---------------------------------

    function updateJourney() {
        const activeIndex = getActiveStation();

        stations.forEach(function (station, index) {
            const isCompleted = completed[index];
            const isActive = index === activeIndex;
            const isLocked = index > activeIndex && !isCompleted;

            station.classList.toggle("active", isActive);
            station.classList.toggle("completed", isCompleted);
            station.classList.toggle("locked", isLocked);

            station.setAttribute(
                "aria-disabled",
                String(isLocked)
            );

            station.setAttribute(
                "aria-current",
                isActive ? "step" : "false"
            );
        });

        updateInformation(activeIndex);
        moveRobot(activeIndex);
    }

    // ---------------------------------
    // COMPLETE A STATION
    // ---------------------------------

    function completeStation(index) {
        if (index < 0 || index > 4) return;

        if (completed[index]) return;

        // لا نفتح محطة قبل إنجاز السابقة
        for (let i = 0; i < index; i++) {
            if (!completed[i]) return;
        }

        completed[index] = true;

        saveProgress();
        updateJourney();

        // تشغيل رسالة الكتكوت التحفيزية
        if (
            window.GesrChick &&
            typeof window.GesrChick.celebrate === "function"
        ) {
            window.GesrChick.celebrate(index);
        }
    }

    // ---------------------------------
    // NAVIGATE TO SECTION
    // ---------------------------------

    function goToSection(index) {
        const target = document.querySelector(
            stationData[index].link
        );

        if (!target) {
            alert("القسم المطلوب غير موجود في الصفحة.");
            return;
        }

        target.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    // ---------------------------------
    // STATION BUTTONS
    // ---------------------------------

    stations.forEach(function (station, index) {
        station.addEventListener("click", function () {
            const activeIndex = getActiveStation();

            if (
                index > activeIndex &&
                !completed[index]
            ) {
                alert(
                    "لسه قدامك خطوة! 🤖\nكمّل المحطة السابقة الأول علشان تفتح المحطة دي."
                );
                return;
            }

            // فتح محطة توثيق الإنجاز يكمل المرحلة الرابعة
            if (index === 3) {
                completeStation(3);
            }

            goToSection(index);
        });
    });

    // ---------------------------------
    // INFORMATION LINK
    // ---------------------------------

    if (infoLink) {
        infoLink.addEventListener("click", function () {
            const activeIndex = getActiveStation();

            if (activeIndex === 3) {
                completeStation(3);
            }
        });
    }

    // ---------------------------------
    // DISCOVER: CAREER DNA
    // ---------------------------------

    document.addEventListener("click", function (event) {
        const button = event.target.closest("#analyzeCareer");

        if (!button) return;

        setTimeout(function () {
            const result = document.getElementById("careerResult");

            if (
                result &&
                result.style.display !== "none" &&
                result.textContent.includes("بصمتك المهنية")
            ) {
                completeStation(0);
            }
        }, 50);
    });

    // ---------------------------------
    // CHALLENGE: SELECT A PROBLEM
    // ---------------------------------

    document.addEventListener("click", function (event) {
        const button = event.target.closest(".challenge-button");

        if (!button) return;

        setTimeout(function () {
            const selected = document.getElementById(
                "selectedProblem"
            );

            if (
                selected &&
                selected.textContent.trim() &&
                selected.textContent.trim() !== "لم تختر تحديًا بعد"
            ) {
                completeStation(1);
            }
        }, 50);
    });

    // ---------------------------------
    // CREATE: SAVE AN INNOVATION
    // ---------------------------------

    function checkInnovationSaved() {
        const workspace = document.getElementById("ideaWorkspace");

        if (!workspace) return;

        const text = workspace.textContent || "";

        if (
            text.includes("ابتكارك اتحفظ بنجاح!") ||
            text.includes("تم تقديم فكرتك وحفظها بنجاح!")
        ) {
            completeStation(2);
        }
    }

    const workspace = document.getElementById("ideaWorkspace");

    if (workspace && "MutationObserver" in window) {
        const innovationObserver = new MutationObserver(function () {
            checkInnovationSaved();
        });

        innovationObserver.observe(workspace, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    // ---------------------------------
    // CONNECT: OPPORTUNITIES
    // ---------------------------------

    function readList(key) {
        try {
            const value = JSON.parse(
                localStorage.getItem(key) || "[]"
            );

            return Array.isArray(value) ? value : [];
        } catch (error) {
            return [];
        }
    }

    document.addEventListener("click", function (event) {
        const saveButton = event.target.closest(
            ".save-opportunity-button"
        );

        const trackButton = event.target.closest(
            ".track-opportunity-button"
        );

        if (!saveButton && !trackButton) return;

        const oldSaved = JSON.stringify(
            readList("gesrSavedOpportunities")
        );

        const oldApplications = JSON.stringify(
            readList("gesrOpportunityApplications")
        );

        setTimeout(function () {
            const newSaved = JSON.stringify(
                readList("gesrSavedOpportunities")
            );

            const newApplications = JSON.stringify(
                readList("gesrOpportunityApplications")
            );

            if (saveButton && oldSaved !== newSaved) {
                const before = JSON.parse(oldSaved);
                const after = JSON.parse(newSaved);

                if (after.length > before.length) {
                    completeStation(4);
                }
            }

            if (
                trackButton &&
                oldApplications !== newApplications
            ) {
                completeStation(4);
            }
        }, 100);
    });

    // ---------------------------------
    // RESIZE
    // ---------------------------------

    let positionTimer = null;

    window.addEventListener("resize", function () {
        clearTimeout(positionTimer);

        positionTimer = setTimeout(function () {
            moveRobot(getActiveStation());
        }, 150);
    });

    // ---------------------------------
    // INITIALIZE
    // ---------------------------------

    updateJourney();

})();