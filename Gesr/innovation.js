// =====================================
// GESR - INNOVATION JOURNEY
// =====================================

(function () {
    const workspace = document.getElementById("ideaWorkspace");
    const selectedProblem = document.getElementById("selectedProblem");
    const oldForm = document.getElementById("ideaForm");
    const oldResult = document.getElementById("ideaResult");
    const challengeButtons = document.querySelectorAll(".challenge-button");

    if (!workspace || !selectedProblem) return;

    // ---------------------------------
    // ADD DESIGN
    // ---------------------------------

    const style = document.createElement("style");

    style.textContent = `
        .innovation-wizard {
            margin-top: 25px;
        }

        .innovation-assistant {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 17px;
            margin-bottom: 25px;
            border-radius: 17px;
            background: linear-gradient(120deg, rgba(108,43,217,.10), rgba(6,182,212,.10));
            border: 1px solid rgba(108,43,217,.18);
        }

        .innovation-robot {
            width: 55px;
            height: 55px;
            min-width: 55px;
            display: grid;
            place-items: center;
            font-size: 31px;
            border-radius: 17px;
            background: linear-gradient(135deg, #8B5CF6, #06B6D4);
            animation: gesrRobotBounce 2s infinite ease-in-out;
        }

        @keyframes gesrRobotBounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
        }

        .innovation-assistant p {
            margin: 5px 0 0;
            line-height: 1.8;
        }

        .innovation-progress {
            display: flex;
            justify-content: space-between;
            gap: 7px;
            margin: 22px 0;
        }

        .innovation-progress-step {
            flex: 1;
            text-align: center;
            min-width: 0;
        }

        .innovation-progress-number {
            width: 35px;
            height: 35px;
            margin: auto;
            display: grid;
            place-items: center;
            border-radius: 50%;
            background: #E2E8F0;
            color: #475569;
            font-weight: bold;
        }

        .innovation-progress-step.active .innovation-progress-number,
        .innovation-progress-step.done .innovation-progress-number {
            color: white;
            background: linear-gradient(135deg, #8B5CF6, #06B6D4);
        }

        .innovation-progress-step small {
            display: block;
            margin-top: 7px;
            font-size: 11px;
            color: var(--gray);
        }

        .innovation-progress-track {
            height: 8px;
            margin: 15px 0 25px;
            border-radius: 20px;
            overflow: hidden;
            background: #E2E8F0;
        }

        .innovation-progress-fill {
            height: 100%;
            width: 20%;
            border-radius: 20px;
            background: linear-gradient(90deg, #8B5CF6, #06B6D4);
            transition: width .3s ease;
        }

        .innovation-step {
            display: none;
            animation: innovationAppear .3s ease;
        }

        .innovation-step.active {
            display: block;
        }

        @keyframes innovationAppear {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .innovation-step h3 {
            margin-bottom: 8px;
        }

        .innovation-hint {
            padding: 12px 15px;
            margin: 15px 0;
            border-radius: 12px;
            background: rgba(6,182,212,.09);
            line-height: 1.8;
            font-size: 14px;
        }

        .innovation-wizard label {
            display: block;
            margin: 17px 0 8px;
            font-weight: 600;
        }

        .innovation-wizard input,
        .innovation-wizard textarea {
            width: 100%;
            padding: 13px 15px;
            border: 1px solid #CBD5E1;
            border-radius: 12px;
            font-family: inherit;
            font-size: 15px;
            background: white;
            color: #1E293B;
            outline: none;
            box-sizing: border-box;
        }

        .innovation-wizard input:focus,
        .innovation-wizard textarea:focus {
            border-color: #8B5CF6;
            box-shadow: 0 0 0 3px rgba(139,92,246,.12);
        }

        .innovation-wizard textarea {
            resize: vertical;
            min-height: 110px;
        }

        .innovation-navigation {
            display: flex;
            justify-content: space-between;
            gap: 12px;
            margin-top: 25px;
        }

        .innovation-navigation button {
            cursor: pointer;
            font-family: inherit;
        }

        .innovation-back {
            padding: 12px 20px;
            border: 1px solid #CBD5E1;
            border-radius: 12px;
            background: transparent;
            color: inherit;
        }

        .innovation-next {
            padding: 12px 22px;
            border: none;
            border-radius: 12px;
            color: white;
            background: linear-gradient(120deg, #6C2BD9, #06B6D4);
        }

        .innovation-next:disabled {
            opacity: .5;
            cursor: not-allowed;
        }

        .innovation-review {
            padding: 17px;
            margin-top: 15px;
            border-radius: 14px;
            background: rgba(108,43,217,.07);
            line-height: 1.9;
        }

        .innovation-review p {
            margin: 7px 0 15px;
            overflow-wrap: anywhere;
        }

        .innovation-review strong {
            color: #8B5CF6;
        }

        .innovation-warning {
            color: #DC2626;
            font-size: 13px;
            margin-top: 10px;
        }

        body.dark-mode .innovation-progress-number {
            background: #303D59;
            color: #F1F5F9;
        }

        body.dark-mode .innovation-wizard input,
        body.dark-mode .innovation-wizard textarea {
            background: #202B42;
            border-color: #394762;
            color: #F1F5F9;
        }

        body.dark-mode .innovation-hint {
            background: rgba(6,182,212,.13);
            color: #E2E8F0;
        }

        body.dark-mode .innovation-review {
            background: #202B42;
        }

        body.dark-mode .innovation-back {
            border-color: #64748B;
            color: #F1F5F9;
        }

        body.dark-mode .innovation-progress-track {
            background: #303D59;
        }

        @media(max-width: 500px) {
            .innovation-progress-step small {
                font-size: 9px;
            }

            .innovation-progress-number {
                width: 29px;
                height: 29px;
                font-size: 12px;
            }

            .innovation-assistant {
                align-items: flex-start;
            }
        }
    `;

    document.head.appendChild(style);

    // ---------------------------------
    // PREPARE THE WORKSPACE
    // ---------------------------------

    if (oldForm) {
        oldForm.style.display = "none";
    }

    if (oldResult) {
        oldResult.style.display = "none";
    }

    const wizard = document.createElement("div");
    wizard.className = "innovation-wizard";

    wizard.innerHTML = `
        <div class="innovation-assistant">
            <div class="innovation-robot">🤖</div>
            <div>
                <strong>أهلًا بيك في معمل الابتكار!</strong>
                <p id="innovationMessage">
                    أنا مساعدك في جسر. هنحوّل فكرتك من مجرد اقتراح إلى خطة تقدر تبدأ تجربتها.
                </p>
            </div>
        </div>

        <div class="innovation-progress" id="innovationProgress">
            <div class="innovation-progress-step active">
                <div class="innovation-progress-number">1</div>
                <small>المشكلة</small>
            </div>
            <div class="innovation-progress-step">
                <div class="innovation-progress-number">2</div>
                <small>المستفيد</small>
            </div>
            <div class="innovation-progress-step">
                <div class="innovation-progress-number">3</div>
                <small>الحل</small>
            </div>
            <div class="innovation-progress-step">
                <div class="innovation-progress-number">4</div>
                <small>الاختبار</small>
            </div>
            <div class="innovation-progress-step">
                <div class="innovation-progress-number">5</div>
                <small>العرض</small>
            </div>
        </div>

        <div class="innovation-progress-track">
            <div class="innovation-progress-fill" id="innovationProgressFill"></div>
        </div>

        <div class="innovation-step active" data-step="0">
            <h3>🔍 أولًا: افهم المشكلة</h3>
            <p>اختيارك للتحدي هو البداية. دلوقتي وضّح لنا المشكلة بشكل أدق.</p>

            <div class="innovation-hint">
                💡 فكر: المشكلة بتحصل إمتى؟ وليه الحلول الموجودة مش كفاية؟
            </div>

            <label for="innovationProblem">اشرح المشكلة من وجهة نظرك</label>
            <textarea id="innovationProblem" placeholder="مثال: الطلاب بيضيعوا وقت طويل في البحث عن مصادر تعليمية مناسبة..." required></textarea>
        </div>

        <div class="innovation-step" data-step="1">
            <h3>👥 ثانيًا: مين المستفيد؟</h3>
            <p>أي ابتكار ناجح لازم يكون بيحل مشكلة حقيقية لشخص أو مجموعة.</p>

            <div class="innovation-hint">
                💡 تخيل شخصًا بيواجه المشكلة دي. مين هو؟ وإيه أكتر حاجة محتاجها؟
            </div>

            <label for="innovationAudience">مين الأشخاص اللي هتستفيد من فكرتك؟</label>
            <input id="innovationAudience" type="text" placeholder="مثال: طلاب الجامعة، المدرسون، أصحاب المشروعات..." required>

            <label for="innovationNeed">إيه أهم احتياج عندهم؟</label>
            <textarea id="innovationNeed" placeholder="اكتب الاحتياج اللي فكرتك هتساعد في تلبيته..." required></textarea>
        </div>

        <div class="innovation-step" data-step="2">
            <h3>💡 ثالثًا: ابتكر الحل</h3>
            <p>هنا تبدأ فكرتك تتحول إلى حل واضح ومميز.</p>

            <div class="innovation-hint">
                💡 مش لازم تبدأ بحاجة ضخمة. فكر في حل بسيط ومفيد، وبعدها طوّره.
            </div>

            <label for="innovationTitle">اسم الابتكار</label>
            <input id="innovationTitle" type="text" placeholder="اختار اسمًا مميزًا لفكرتك" required>

            <label for="innovationSolution">اشرح الحل بتاعك</label>
            <textarea id="innovationSolution" placeholder="إيه اللي هتقدمه؟ وإزاي هيحل المشكلة؟ وإيه المختلف في فكرتك؟" required></textarea>
        </div>

        <div class="innovation-step" data-step="3">
            <h3>🧪 رابعًا: اختبر فكرتك</h3>
            <p>الفكرة محتاجة تجربة علشان نعرف هل هتنجح فعلًا ولا محتاجة تطوير.</p>

            <div class="innovation-hint">
                💡 ابدأ بتجربة صغيرة. ممكن تسأل 5 طلاب، أو تعمل نموذجًا بسيطًا، أو تختبر جزءًا واحدًا من الحل.
            </div>

            <label for="innovationTest">إزاي هتختبر فكرتك؟</label>
            <textarea id="innovationTest" placeholder="اكتب أول تجربة هتعملها علشان تتأكد إن الحل مفيد..." required></textarea>

            <label for="innovationResources">إيه اللي هتحتاجه علشان تبدأ؟</label>
            <textarea id="innovationResources" placeholder="مثال: أدوات، برنامج، فريق، وقت، مكان..." required></textarea>
        </div>

        <div class="innovation-step" data-step="4">
            <h3>🚀 خامسًا: اعرض ابتكارك</h3>
            <p>وصلنا للمرحلة الأخيرة! راجع تفاصيل فكرتك قبل ما تحفظها.</p>

            <div class="innovation-review" id="innovationReview"></div>

            <div class="innovation-hint">
                ✨ مبروك! أنت كده حولت مشكلة إلى فكرة لها مستفيد وحل وخطة اختبار. احفظها وابدأ طوّرها.
            </div>
        </div>

        <p class="innovation-warning" id="innovationWarning"></p>

        <div class="innovation-navigation">
            <button type="button" class="innovation-back" id="innovationBack">
                ← السابق
            </button>
            <button type="button" class="innovation-next" id="innovationNext">
                التالي →
            </button>
        </div>
    `;

    workspace.appendChild(wizard);

    // ---------------------------------
    // WIZARD DATA
    // ---------------------------------

    let currentStep = 0;

    const messages = [
        "خلينا نفهم المشكلة كويس قبل ما نفكر في الحل.",
        "فكر في الناس اللي بتواجه المشكلة. مين محتاج مساعدتك؟",
        "دلوقتي دورك تبتكر. خليك جريء وفكر بشكل مختلف!",
        "أي فكرة قوية محتاجة تجربة. ابدأ بحاجة بسيطة.",
        "راجع فكرتك. أنت قربت تحولها لخطوة حقيقية!"
    ];

    const steps = wizard.querySelectorAll(".innovation-step");
    const progressSteps = wizard.querySelectorAll(".innovation-progress-step");

    const progressFill = document.getElementById("innovationProgressFill");
    const message = document.getElementById("innovationMessage");

    const backButton = document.getElementById("innovationBack");
    const nextButton = document.getElementById("innovationNext");

    const warning = document.getElementById("innovationWarning");

    const fields = {
        problem: document.getElementById("innovationProblem"),
        audience: document.getElementById("innovationAudience"),
        need: document.getElementById("innovationNeed"),
        title: document.getElementById("innovationTitle"),
        solution: document.getElementById("innovationSolution"),
        test: document.getElementById("innovationTest"),
        resources: document.getElementById("innovationResources")
    };

    // ---------------------------------
    // GET CURRENT CHALLENGE
    // ---------------------------------

    function getProblem() {
        const value = selectedProblem.textContent.trim();

        if (!value || value === "لم تختر تحديًا بعد") {
            return "";
        }

        return value;
    }

    // ---------------------------------
    // REVIEW
    // ---------------------------------

    function addReviewLine(container, heading, value) {
        const title = document.createElement("strong");
        title.textContent = heading;

        const paragraph = document.createElement("p");
        paragraph.textContent = value;

        container.appendChild(title);
        container.appendChild(paragraph);
    }

    function buildReview() {
        const review = document.getElementById("innovationReview");

        review.textContent = "";

        addReviewLine(review, "التحدي المختار", getProblem());
        addReviewLine(review, "تفاصيل المشكلة", fields.problem.value.trim());
        addReviewLine(review, "المستفيدون", fields.audience.value.trim());
        addReviewLine(review, "احتياجاتهم", fields.need.value.trim());
        addReviewLine(review, "اسم الابتكار", fields.title.value.trim());
        addReviewLine(review, "الحل المقترح", fields.solution.value.trim());
        addReviewLine(review, "طريقة الاختبار", fields.test.value.trim());
        addReviewLine(review, "الموارد المطلوبة", fields.resources.value.trim());
    }

    // ---------------------------------
    // VALIDATE EACH STEP
    // ---------------------------------

    function validateStep() {
        warning.textContent = "";

        if (currentStep === 0 && !fields.problem.value.trim()) {
            warning.textContent = "اكتب تفاصيل المشكلة الأول علشان نكمل.";
            fields.problem.focus();
            return false;
        }

        if (currentStep === 1) {
            if (!fields.audience.value.trim() || !fields.need.value.trim()) {
                warning.textContent = "حدد المستفيدين واحتياجهم علشان نكمل.";
                return false;
            }
        }

        if (currentStep === 2) {
            if (!fields.title.value.trim() || !fields.solution.value.trim()) {
                warning.textContent = "اكتب اسم الابتكار واشرح الحل.";
                return false;
            }
        }

        if (currentStep === 3) {
            if (!fields.test.value.trim() || !fields.resources.value.trim()) {
                warning.textContent = "اكتب طريقة اختبار فكرتك والموارد اللي هتحتاجها.";
                return false;
            }
        }

        return true;
    }

    // ---------------------------------
    // SHOW STEP
    // ---------------------------------

    function showStep() {
        steps.forEach(function (step, index) {
            step.classList.toggle("active", index === currentStep);
        });

        progressSteps.forEach(function (step, index) {
            step.classList.toggle("active", index === currentStep);
            step.classList.toggle("done", index < currentStep);
        });

        progressFill.style.width = ((currentStep + 1) / 5 * 100) + "%";

        message.textContent = messages[currentStep];

        backButton.style.visibility = currentStep === 0
            ? "hidden"
            : "visible";

        nextButton.textContent = currentStep === 4
            ? "احفظ ابتكاري 💾"
            : "التالي ←";

        if (currentStep === 4) {
            buildReview();
        }

        warning.textContent = "";
    }

    // ---------------------------------
    // SAVE INNOVATION
    // ---------------------------------

    function saveInnovation() {
        const problem = getProblem();

        if (!problem) {
            alert("اختار تحديًا من الأعلى الأول.");
            return;
        }

        const newIdea = {
            title: fields.title.value.trim(),
            problem: problem,
            description: fields.solution.value.trim(),
            problemDetails: fields.problem.value.trim(),
            audience: fields.audience.value.trim(),
            audienceNeed: fields.need.value.trim(),
            testPlan: fields.test.value.trim(),
            resources: fields.resources.value.trim(),
            createdAt: new Date().toLocaleDateString("ar-EG")
        };

        try {
            const ideas = JSON.parse(
                localStorage.getItem("gesrIdeas") || "[]"
            );

            if (!Array.isArray(ideas)) {
                throw new Error("Invalid saved ideas");
            }

            ideas.push(newIdea);

            localStorage.setItem("gesrIdeas", JSON.stringify(ideas));

        } catch (error) {
            alert("تعذر حفظ الابتكار. تأكد من إعدادات المتصفح ومساحة التخزين.");
            return;
        }

        const result = document.createElement("div");

        result.className = "innovation-review";

        const successTitle = document.createElement("h3");
        successTitle.textContent = "🎉 ابتكارك اتحفظ بنجاح!";

        const successText = document.createElement("p");
        successText.textContent =
            "أحسنت! فكرتك بقت محفوظة في قسم أفكارك. الخطوة الجاية إنك تبدأ تجربها على أرض الواقع.";

        const ideaName = document.createElement("strong");
        ideaName.textContent = newIdea.title;

        result.appendChild(successTitle);
        result.appendChild(successText);
        result.appendChild(ideaName);

        wizard.innerHTML = "";
        wizard.appendChild(result);

        if (typeof displaySavedIdeas === "function") {
            displaySavedIdeas();
        }

        if (typeof createSlidePath === "function") {
            createSlidePath();
        }

        const savedSection = document.querySelector(".saved-ideas-section");

        if (savedSection) {
            setTimeout(function () {
                savedSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 300);
        }
    }

    // ---------------------------------
    // NAVIGATION
    // ---------------------------------

    nextButton.addEventListener("click", function () {
        if (!getProblem()) {
            alert("اختار تحديًا من البطاقات الموجودة بالأعلى الأول.");
            return;
        }

        if (!validateStep()) return;

        if (currentStep < 4) {
            currentStep++;
            showStep();

        } else {
            saveInnovation();
        }
    });

    backButton.addEventListener("click", function () {
        if (currentStep > 0) {
            currentStep--;
            showStep();
        }
    });

    // ---------------------------------
    // CHALLENGE SELECTION
    // ---------------------------------

    challengeButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            currentStep = 0;
            showStep();

            wizard.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    });

    // ---------------------------------
    // INITIAL STATE
    // ---------------------------------

    showStep();

})();