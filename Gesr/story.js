/* =====================================
   GESR STORY - THE STORY OF GESR
   Stable Speech Controls
===================================== */

(function () {
    "use strict";

    function initGesrStory() {

        const story = document.getElementById("gesrStory");
        const openButton = document.getElementById("gesrStoryToggle");
        const closeButton = document.getElementById("gesrStoryClose");
        const textBox = document.getElementById("gesrStoryText");

        const playButton = document.getElementById("gesrStoryPlay");
        const pauseButton = document.getElementById("gesrStoryPause");
        const stopButton = document.getElementById("gesrStoryStop");

        if (!story || !openButton || !closeButton || !textBox) {
            console.warn("GESR Story: Missing essential elements.");
            return;
        }

        const storyParts = [
            {
                title: "البداية: لماذا أنشأنا جسر؟",
                text: "أهلًا بك في جسر! هل فكرت يومًا ماذا ستفعل بعد الدراسة؟ كثير من الطلاب يمتلكون قدرات وأحلامًا، لكنهم لا يعرفون من أين يبدأون، أو كيف يحولون ما يتعلمونه إلى فرصة حقيقية. من هنا بدأت حكاية جسر."
            },
            {
                title: "المشكلة التي نحاول حلها",
                text: "قد تتعلم أشياء كثيرة، وتبحث في مصادر متعددة، لكن تظل محتارًا: ما المجال المناسب لي؟ ما المهارات التي أحتاج إليها؟ وكيف أكتسب خبرة قبل التخرج؟ جسر يحاول أن يجعل الطريق أوضح، ويجمع خطوات الاستعداد للمستقبل في رحلة واحدة."
            },
            {
                title: "المحطة الأولى: اكتشف نفسك",
                text: "في المحطة الأولى، ستتعرف على اهتماماتك وطريقة تفكيرك ونقاط قوتك من خلال بصمتك المهنية. الهدف ليس وضعك داخل قالب محدد، بل مساعدتك على فهم نفسك واكتشاف المجالات التي قد تناسبك."
            },
            {
                title: "المحطة الثانية: اكتشف التحديات",
                text: "بعد أن تتعرف على نفسك، ستنتقل إلى العالم من حولك. ابحث عن مشكلة حقيقية تستحق الاهتمام، وافهم من يتأثر بها ولماذا تحتاج إلى حل. فكل فكرة عظيمة قد تبدأ بملاحظة مشكلة لم ينتبه إليها الآخرون."
            },
            {
                title: "المحطة الثالثة: ابتكر حلًا",
                text: "هنا تتحول الملاحظة إلى ابتكار. فكر في حلول مختلفة، واختر فكرة قابلة للتطوير، وحاول أن تحولها إلى تصور أو نموذج أولي. لا يشترط أن يكون الحل مثاليًا من البداية؛ المهم أن تبدأ وتتعلم."
            },
            {
                title: "المحطة الرابعة: وثّق إنجازك",
                text: "الأفكار وحدها لا تكفي. وثّق ما أنجزته، واشرح المشكلة والحل ودورك والمهارات التي استخدمتها. بهذه الطريقة يصبح مجهودك دليلًا عمليًا تستطيع عرضه في ملف أعمالك وسيرتك الذاتية."
            },
            {
                title: "المحطة الخامسة: انطلق نحو الفرص",
                text: "بعد أن تعرفت على نفسك، وعملت على مشكلة، وابتكرت حلًا، ووثقت إنجازك، أصبحت أكثر استعدادًا للبحث عن فرص التدريب والعمل والتعلم. استكشف الفرص، وتواصل مع الآخرين، وابدأ في اتخاذ خطواتك."
            },
            {
                title: "وماذا بعد الرحلة؟",
                text: "انتهاء المحطات ليس نهاية الطريق. إنها بداية مرحلة جديدة. استخدم ما اكتشفته عن نفسك وإنجازاتك لبناء خريطة لمستقبلك المهني، وحدد مهاراتك القادمة، ومشروعاتك، وخطواتك نحو هدفك."
            },
            {
                title: "رسالة جسر إليك",
                text: "تذكر دائمًا: ليس عليك أن تعرف كل شيء الآن، وليس عليك أن تنتظر التخرج حتى تبدأ. خطوة صغيرة اليوم قد تصنع فرقًا كبيرًا غدًا. نحن في جسر نؤمن أن لكل شخص طريقًا يستحق أن يكتشفه. أهلًا بك في رحلتك!"
            }
        ];

        const speechSupported = "speechSynthesis" in window;

        let currentPart = 0;
        let isStoryOpen = false;
        let isPlaying = false;
        let isPaused = false;
        let speechId = 0;
        let storyTimer = null;

        function showPart(index) {
            if (index < 0 || index >= storyParts.length) return;

            currentPart = index;

            const part = storyParts[index];

            textBox.style.opacity = "0";

            setTimeout(function () {
                textBox.innerHTML =
                    "<strong>" + part.title + "</strong><br><br>" +
                    part.text;

                textBox.style.opacity = "1";
            }, 150);
        }

        function getArabicVoice() {
            const voices = window.speechSynthesis.getVoices();

            return (
                voices.find(function (voice) {
                    return voice.lang.toLowerCase() === "ar-eg";
                }) ||
                voices.find(function (voice) {
                    return voice.lang.toLowerCase().startsWith("ar");
                }) ||
                null
            );
        }

        function updateButtons() {
            if (playButton) {
                playButton.disabled = !speechSupported || isPlaying;
            }

            if (pauseButton) {
                pauseButton.disabled = !speechSupported || !isPlaying || isPaused;
            }

            if (stopButton) {
                stopButton.disabled = !speechSupported || (!isPlaying && !isPaused);
            }
        }

        function clearStoryTimer() {
            if (storyTimer) {
                clearTimeout(storyTimer);
                storyTimer = null;
            }
        }

        function speakCurrentPart() {

            if (!isStoryOpen || !speechSupported) return;

            clearStoryTimer();

            const thisSpeechId = ++speechId;
            const part = storyParts[currentPart];

            if (!part) return;

            isPlaying = true;
            isPaused = false;

            updateButtons();

            const utterance = new SpeechSynthesisUtterance(
                part.title + ". " + part.text
            );

            utterance.lang = "ar-EG";
            utterance.rate = 0.88;
            utterance.pitch = 1;
            utterance.volume = 1;

            const voice = getArabicVoice();

            if (voice) {
                utterance.voice = voice;
            }

            utterance.onend = function () {

                if (thisSpeechId !== speechId || !isStoryOpen) return;

                if (currentPart < storyParts.length - 1) {

                    currentPart++;
                    showPart(currentPart);

                    storyTimer = setTimeout(function () {

                        if (
                            thisSpeechId === speechId &&
                            isStoryOpen &&
                            isPlaying &&
                            !isPaused
                        ) {
                            speakCurrentPart();
                        }

                    }, 700);

                } else {

                    isPlaying = false;
                    isPaused = false;

                    textBox.innerHTML +=
                        "<br><br><strong>✨ انتهت الحكاية. شكرًا لوجودك معنا!</strong>";

                    updateButtons();
                }
            };

            utterance.onerror = function (event) {

                if (thisSpeechId !== speechId) return;

                if (
                    event.error === "canceled" ||
                    event.error === "interrupted"
                ) {
                    return;
                }

                isPlaying = false;
                isPaused = false;

                updateButtons();

                console.warn("GESR Story voice error:", event.error);
            };

            window.speechSynthesis.speak(utterance);
        }

        function openStory() {

            isStoryOpen = true;
            currentPart = 0;

            speechId++;
            clearStoryTimer();

            if (speechSupported) {
                window.speechSynthesis.cancel();
            }

            isPlaying = false;
            isPaused = false;

            story.hidden = false;
            story.removeAttribute("hidden");

            document.body.style.overflow = "hidden";

            showPart(0);
            updateButtons();

            closeButton.focus();
        }

        function closeStory() {

            isStoryOpen = false;

            speechId++;
            clearStoryTimer();

            if (speechSupported) {
                window.speechSynthesis.cancel();
            }

            isPlaying = false;
            isPaused = false;

            story.hidden = true;
            document.body.style.overflow = "";

            updateButtons();

            openButton.focus();
        }

        function playStory() {

            if (!isStoryOpen || !speechSupported) return;

            if (isPaused) {

                isPaused = false;
                isPlaying = true;

                window.speechSynthesis.resume();

                updateButtons();

                return;
            }

            if (isPlaying) return;

            speakCurrentPart();
        }

        function pauseStory() {

            if (!speechSupported || !isPlaying || isPaused) return;

            clearStoryTimer();

            isPaused = true;
            isPlaying = false;

            window.speechSynthesis.pause();

            updateButtons();
        }

        function stopStory() {

            if (!speechSupported) return;

            speechId++;
            clearStoryTimer();

            window.speechSynthesis.cancel();

            isPlaying = false;
            isPaused = false;

            currentPart = 0;

            showPart(0);
            updateButtons();
        }

        openButton.addEventListener("click", openStory);

        closeButton.addEventListener("click", closeStory);

        if (playButton) {
            playButton.addEventListener("click", playStory);
        }

        if (pauseButton) {
            pauseButton.addEventListener("click", pauseStory);
        }

        if (stopButton) {
            stopButton.addEventListener("click", stopStory);
        }

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && isStoryOpen) {
                closeStory();
            }
        });

        updateButtons();

        console.log("GESR Story is ready 🌉");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initGesrStory);
    } else {
        initGesrStory();
    }

})();