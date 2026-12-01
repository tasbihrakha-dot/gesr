// =====================================
// GESR DECORATIONS
// JOURNEY ROBOT + CAREER JELLYFISH
// + CHALLENGE BOT + NEXT STEP PORTAL
// =====================================

(function () {
    "use strict";

    // =====================================
    // FIRST ROBOT: VERTICAL JOURNEY SLIDE
    // =====================================

    function createGesrRobot() {
        const oldScene = document.getElementById("gesrSlideScene");

        if (oldScene) oldScene.remove();

        const scene = document.createElement("div");

        scene.id = "gesrSlideScene";
        scene.setAttribute("aria-hidden", "true");

        scene.innerHTML = `
            <svg id="gesrSlideTrack">
                <defs>
                    <linearGradient
                        id="gesrSlideGradient"
                        x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="#8B5CF6"/>
                        <stop offset="50%" stop-color="#06B6D4"/>
                        <stop offset="100%" stop-color="#EC75D8"/>
                    </linearGradient>
                </defs>
                <path class="gesr-slide-shadow"></path>
                <path class="gesr-slide-rail"></path>
                <path class="gesr-slide-inner"></path>
            </svg>

            <div id="gesrRobot">
                <div class="gesr-robot-aura"></div>
                <div class="gesr-robot-antenna"></div>
                <div class="gesr-robot-head">
                    <div class="gesr-robot-face">
                        <span class="gesr-robot-eye"></span>
                        <span class="gesr-robot-eye"></span>
                        <span class="gesr-robot-mouth"></span>
                    </div>
                </div>
                <div class="gesr-robot-body">
                    <div class="gesr-robot-core"></div>
                </div>
                <div class="gesr-robot-arm left"></div>
                <div class="gesr-robot-arm right"></div>
                <div class="gesr-robot-leg left"></div>
                <div class="gesr-robot-leg right"></div>
            </div>
        `;

        document.body.appendChild(scene);

        return {
            scene,
            svg: scene.querySelector("#gesrSlideTrack"),
            robot: scene.querySelector("#gesrRobot"),
            shadow: scene.querySelector(".gesr-slide-shadow"),
            rail: scene.querySelector(".gesr-slide-rail"),
            inner: scene.querySelector(".gesr-slide-inner")
        };
    }

    const slideElements = createGesrRobot();

    let slideLength = 0;
    let startY = 160;
    let endY = 0;
    let slideX = 0;
    let animationFrame = null;
    let resizeTimer = null;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function getJourneyEnd() {
        const journeySection = document.getElementById("journey");

        if (!journeySection) {
            return document.documentElement.scrollHeight;
        }

        const sectionTop =
            journeySection.getBoundingClientRect().top +
            window.scrollY;

        return sectionTop + journeySection.offsetHeight - 25;
    }

    function createSlidePath() {
        const width = window.innerWidth;
        const isMobile = width <= 750;

        slideX = isMobile ? width - 35 : width - 65;

        startY = 90;
        endY = Math.max(startY + 300, getJourneyEnd());
        slideLength = endY - startY;

        slideElements.scene.style.position = "absolute";
        slideElements.scene.style.top = "0";
        slideElements.scene.style.left = "0";
        slideElements.scene.style.width = width + "px";
        slideElements.scene.style.height = endY + "px";

        slideElements.svg.setAttribute(
            "viewBox",
            "0 0 " + width + " " + endY
        );

        slideElements.svg.setAttribute("width", width);
        slideElements.svg.setAttribute("height", endY);

        const pathData =
            "M " + slideX + " " + startY +
            " L " + slideX + " " + endY;

        slideElements.shadow.setAttribute("d", pathData);
        slideElements.rail.setAttribute("d", pathData);
        slideElements.inner.setAttribute("d", pathData);

        updateRobotPosition();
    }

    function updateRobotPosition() {
        if (!slideLength) return;

        const maxScroll = Math.max(
            1,
            endY - window.innerHeight
        );

        const progress = Math.max(
            0,
            Math.min(1, window.scrollY / maxScroll)
        );

        const robotY = startY + (slideLength * progress);

        drawRobotPosition(robotY);
    }

    function drawRobotPosition(positionY) {
        const isMobile = window.innerWidth <= 750;
        const robotScale = isMobile ? 0.48 : 0.58;

        slideElements.robot.style.left = slideX + "px";
        slideElements.robot.style.top = positionY + "px";

        slideElements.robot.style.transform =
            "translate(-50%, -50%) scale(" + robotScale + ")";

        slideElements.robot.classList.toggle(
            "is-sliding",
            !prefersReducedMotion.matches
        );
    }

    // =====================================
    // SECOND CHARACTER: CAREER JELLYFISH
    // =====================================

    function createCareerRobot() {
        const oldRobot = document.getElementById(
            "gesrCareerRobotScene"
        );

        if (oldRobot) oldRobot.remove();

        const scene = document.createElement("div");

        scene.id = "gesrCareerRobotScene";
        scene.setAttribute("aria-hidden", "true");

        scene.innerHTML = `
            <div id="gesrCareerRobot">
                <div class="jelly-aura"></div>
                <div class="jelly-orbit jelly-orbit-one"></div>
                <div class="jelly-orbit jelly-orbit-two"></div>

                <div class="jelly-spark spark-one">✦</div>
                <div class="jelly-spark spark-two">✧</div>
                <div class="jelly-spark spark-three">·</div>

                <div class="jelly-cap"></div>

                <div class="jelly-bell">
                    <div class="jelly-bell-shine"></div>
                    <div class="jelly-bell-glow"></div>

                    <div class="jelly-face">
                        <span class="jelly-eye"></span>
                        <span class="jelly-eye"></span>
                        <span class="jelly-smile"></span>
                    </div>

                    <div class="jelly-blush blush-left"></div>
                    <div class="jelly-blush blush-right"></div>
                </div>

                <div class="jelly-tentacles">
                    <span class="jelly-tentacle tentacle-one"></span>
                    <span class="jelly-tentacle tentacle-two"></span>
                    <span class="jelly-tentacle tentacle-three"></span>
                    <span class="jelly-tentacle tentacle-four"></span>
                    <span class="jelly-tentacle tentacle-five"></span>
                    <span class="jelly-tentacle tentacle-six"></span>
                </div>

                <div class="jelly-bottom-glow"></div>

                <div class="jelly-label">DISCOVER YOU</div>
            </div>
        `;

        document.body.appendChild(scene);

        return {
            scene,
            robot: scene.querySelector("#gesrCareerRobot")
        };
    }

    const careerElements = createCareerRobot();

    let careerStartY = 0;
    let careerEndY = 0;
    let careerStartScroll = 0;
    let careerEndScroll = 0;
    let careerRobotX = 0;

    function getCareerSection() {
        return document.getElementById("skills");
    }

    function createCareerRobotPath() {
        const section = getCareerSection();

        if (!section) {
            careerElements.scene.style.display = "none";
            return;
        }

        careerElements.scene.style.display = "block";

        const quizCard = section.querySelector(".quiz-card");

        if (!quizCard) return;

        const sectionRect = section.getBoundingClientRect();
        const quizRect = quizCard.getBoundingClientRect();

        const sectionTop = sectionRect.top + window.scrollY;
        const sectionBottom = sectionTop + section.offsetHeight;

        const isMobile = window.innerWidth <= 750;

        careerStartY = sectionTop + 145;

        careerEndY = Math.max(
            careerStartY + 100,
            sectionBottom - 115
        );

        careerStartScroll = sectionTop - 100;

        careerEndScroll = Math.max(
            careerStartScroll + 1,
            sectionBottom - window.innerHeight + 100
        );

        if (isMobile) {
            careerRobotX = 27;
        } else {
            careerRobotX = Math.max(42, quizRect.left - 48);
        }

        careerElements.scene.style.position = "absolute";
        careerElements.scene.style.top = "0";
        careerElements.scene.style.left = "0";
        careerElements.scene.style.width = "100%";
        careerElements.scene.style.height =
            document.documentElement.scrollHeight + "px";

        updateCareerRobotPosition();
    }

    function updateCareerRobotPosition() {
        const section = getCareerSection();

        if (!section) return;

        const currentScroll = window.scrollY;

        const sectionTop =
            section.getBoundingClientRect().top + currentScroll;

        const sectionBottom = sectionTop + section.offsetHeight;

        const isInsideSection =
            currentScroll + window.innerHeight > sectionTop &&
            currentScroll < sectionBottom;

        careerElements.robot.style.visibility =
            isInsideSection ? "visible" : "hidden";

        let progress =
            (currentScroll - careerStartScroll) /
            (careerEndScroll - careerStartScroll);

        progress = Math.max(0, Math.min(1, progress));

        const robotY =
            careerStartY +
            (careerEndY - careerStartY) * progress;

        const isMobile = window.innerWidth <= 750;
        const robotScale = isMobile ? 0.36 : 0.52;

        careerElements.robot.style.left = careerRobotX + "px";
        careerElements.robot.style.top = robotY + "px";

        careerElements.robot.style.transform =
            "translate(-50%, -50%) scale(" + robotScale + ")";

        careerElements.robot.classList.toggle(
            "career-robot-moving",
            !prefersReducedMotion.matches &&
            isInsideSection &&
            currentScroll >= careerStartScroll &&
            currentScroll <= careerEndScroll
        );
    }

    // =====================================
    // THIRD ROBOT: CHALLENGE BOT
    // =====================================

    function createChallengeRobot() {
        const workspace = document.getElementById("ideaWorkspace");

        const oldScene = document.getElementById(
            "gesrChallengeRobotScene"
        );

        if (oldScene) oldScene.remove();

        if (!workspace) return;

        const scene = document.createElement("div");

        scene.id = "gesrChallengeRobotScene";
        scene.setAttribute("aria-hidden", "true");

        scene.innerHTML = `
            <div id="gesrChallengeRobot">
                <div class="challenge-robot-aura"></div>

                <div class="challenge-robot-orbit orbit-one"></div>
                <div class="challenge-robot-orbit orbit-two"></div>
                <div class="challenge-robot-orbit orbit-three"></div>

                <div class="challenge-robot-spark spark-one">✦</div>
                <div class="challenge-robot-spark spark-two">✧</div>
                <div class="challenge-robot-spark spark-three">✦</div>

                <div class="challenge-robot-antenna">
                    <span></span>
                </div>

                <div class="challenge-robot-head">
                    <div class="challenge-robot-face">
                        <span class="challenge-robot-eye"></span>
                        <span class="challenge-robot-eye"></span>
                        <span class="challenge-robot-smile"></span>
                    </div>
                </div>

                <div class="challenge-robot-body">
                    <div class="challenge-robot-core"></div>
                    <div class="challenge-robot-chest-light"></div>
                </div>

                <div class="challenge-robot-arm arm-left"></div>
                <div class="challenge-robot-arm arm-right"></div>

                <div class="challenge-robot-base"></div>

                <div class="challenge-robot-label">CHALLENGE</div>
            </div>
        `;

        workspace.appendChild(scene);
    }

    // =====================================
    // FOURTH FEATURE: NEXT STEP PORTAL
    // =====================================

    function createNextPortal() {
        const container = document.getElementById("gesrNextPortal");

        if (!container) return;

        container.innerHTML = `
            <div class="gesr-portal-content">

                <div class="gesr-portal-visual" aria-hidden="true">

                    <div class="gesr-portal-glow"></div>
                    <div class="gesr-portal-ring portal-ring-one"></div>
                    <div class="gesr-portal-ring portal-ring-two"></div>
                    <div class="gesr-portal-ring portal-ring-three"></div>

                    <div class="gesr-portal-stars">
                        <span>✦</span>
                        <span>✧</span>
                        <span>✦</span>
                        <span>·</span>
                    </div>

                    <div class="gesr-portal-door">
                        <div class="gesr-portal-door-inner"></div>
                        <div class="gesr-portal-door-light"></div>
                    </div>

                    <div class="gesr-portal-bot">
                        <div class="portal-bot-antenna">
                            <span></span>
                        </div>

                        <div class="portal-bot-head">
                            <div class="portal-bot-face">
                                <span></span>
                                <span></span>
                                <i></i>
                            </div>
                        </div>

                        <div class="portal-bot-body">
                            <div class="portal-bot-heart"></div>
                        </div>

                        <div class="portal-bot-arm left"></div>
                        <div class="portal-bot-arm right"></div>
                    </div>

                </div>

                <div class="gesr-portal-text">
                    <span class="gesr-portal-eyebrow">
                        YOUR NEXT CHAPTER
                    </span>

                    <h2>
                        التحديات كانت البداية...
                        <span>مستعد تكتشف فرصتك الجاية؟</span>
                    </h2>

                    <p>
                        كل فكرة ابتكرتها وكل مهارة اكتسبتها
                        ممكن تكون أول خطوة نحو فرصة تغيّر مستقبلك.
                    </p>

                    <button
                        type="button"
                        class="gesr-portal-button"
                        id="gesrPortalButton">
                        انطلق نحو فرصتك
                        <span>←</span>
                    </button>

                    <div class="gesr-portal-caption">
                        <span></span>
                        مستقبلك أقرب مما تتخيل
                        <span></span>
                    </div>
                </div>

            </div>
        `;

        const button = container.querySelector("#gesrPortalButton");

        button.addEventListener("click", function () {
            const opportunities = document.getElementById("opportunities");

            if (!opportunities) return;

            opportunities.scrollIntoView({
                behavior: prefersReducedMotion.matches ? "auto" : "smooth",
                block: "start"
            });
        });
    }

   function createOpportunityRadar() {
    const grid = document.getElementById("opportunitiesGrid");

    if (!grid) return;

    const oldRobot = document.getElementById("gesrOpportunityRadar");

    if (oldRobot) {
        oldRobot.closest(".gesr-opportunity-stage")?.remove();
    }

    const stage = document.createElement("div");
    stage.className = "gesr-opportunity-stage";

    const robot = document.createElement("div");
    robot.id = "gesrOpportunityRadar";
    robot.className = "gesr-welcome-robot";

    robot.setAttribute("aria-hidden", "true");

    robot.innerHTML = `
        <div class="welcome-speech">
            <span>أهلًا بيك في جسر!</span>
            <small>فرصتك الجاية مستنياك ✨</small>
        </div>

        <div class="welcome-robot">

            <div class="welcome-antenna">
                <span></span>
            </div>

            <div class="welcome-head">
                <div class="welcome-face">
                    <span class="welcome-eye"></span>
                    <span class="welcome-eye"></span>
                    <i class="welcome-smile"></i>
                </div>
            </div>

            <div class="welcome-neck"></div>

            <div class="welcome-body">
                <div class="welcome-core"></div>
            </div>

            <div class="welcome-arm welcome-arm-left"></div>
            <div class="welcome-arm welcome-arm-right"></div>

            <div class="welcome-leg welcome-leg-left"></div>
            <div class="welcome-leg welcome-leg-right"></div>

            <div class="welcome-platform">
    <div class="platform-ring platform-ring-one"></div>
    <div class="platform-ring platform-ring-two"></div>
    <div class="platform-light"></div>
</div>

<div class="welcome-shadow"></div>

        </div>
    `;

    stage.appendChild(robot);
    grid.appendChild(stage);
}
    
    // =====================================
    // SCROLL UPDATE
    // =====================================

    function requestSlideUpdate() {
        if (animationFrame !== null) return;

        animationFrame = requestAnimationFrame(function () {
            updateRobotPosition();
            updateCareerRobotPosition();

            animationFrame = null;
        });
    }

    // =====================================
    // INITIALIZE ROBOTS AND PORTAL
    // =====================================

    function initializeSlide() {
    createSlidePath();
    createCareerRobotPath();
    createChallengeRobot();
    createNextPortal();
    createOpportunityRadar();

        window.addEventListener(
            "scroll",
            requestSlideUpdate,
            { passive: true }
        );

        window.addEventListener("resize", function () {
            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(function () {
                createSlidePath();
                createCareerRobotPath();
            }, 150);
        });

        window.addEventListener("load", function () {
            createSlidePath();
            createCareerRobotPath();
        });
    }

    // =====================================
    // KEEP COMPATIBILITY WITH MAIN FILES
    // =====================================

    window.createSlidePath = createSlidePath;

    // =====================================
    // START
    // =====================================

    initializeSlide();

})();