/* =====================================
   GESR - MOTIVATIONAL CHICK
   الكتكوت التحفيزي
===================================== */

(function () {
    "use strict";

    if (window.GesrChick) return;

    const messages = {
        0: "برافو! عرفت نفسك أكتر، ودي أول خطوة للنجاح! 🌟",
        1: "عاش! أنت مش بتكتفي بمشاهدة المشكلة، أنت بتواجهها! 🎯",
        2: "واو! حولت فكرة لحل ممكن يغيّر حاجة بجد! 💡",
        3: "إنجازك يستحق الفخر! خليك مكمل، أنت قدها! 🏆",
        4: "مبروك! أنت جاهز تخطو للعالم الحقيقي! 🚀"
    };

    // إنشاء شخصية الكتكوت
    const chick = document.createElement("div");

    chick.className = "gesr-chick";

    chick.innerHTML = `
        <div class="gesr-chick-bubble"
             id="gesrChickMessage"
             aria-live="polite">
        </div>

        <div class="gesr-chick-character"
             aria-hidden="true">
            🐥
        </div>
    `;

    document.body.appendChild(chick);

    const messageBox = chick.querySelector(
        "#gesrChickMessage"
    );

    let hideTimer = null;
    let audioContext = null;

    // صوت ظهور الكتكوت
    function playAppearSound() {
        try {
            const AudioContextClass =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContextClass) return;

            if (!audioContext) {
                audioContext = new AudioContextClass();
            }

            function playTone() {
                const oscillator =
                    audioContext.createOscillator();

                const gain =
                    audioContext.createGain();

                oscillator.type = "triangle";

                oscillator.frequency.setValueAtTime(
                    780,
                    audioContext.currentTime
                );

                gain.gain.setValueAtTime(
                    0.0001,
                    audioContext.currentTime
                );

                gain.gain.exponentialRampToValueAtTime(
                    0.52,
                    audioContext.currentTime + 0.015
                );

                gain.gain.exponentialRampToValueAtTime(
                    0.0001,
                    audioContext.currentTime + 0.17
                );

                oscillator.connect(gain);
                gain.connect(audioContext.destination);

                oscillator.start();

                oscillator.stop(
                    audioContext.currentTime + 0.18
                );
            }

            if (audioContext.state === "suspended") {
                audioContext.resume().then(playTone);
            } else {
                playTone();
            }

        } catch (error) {
            console.warn(
                "GESR Chick sound error:",
                error
            );
        }
    }

    // إخفاء الكتكوت
    function hideChick() {
        chick.classList.remove("show");
        chick.classList.add("hide");

        setTimeout(function () {
            chick.classList.remove("hide");
        }, 450);
    }

    // إظهار الكتكوت
    function celebrate(index) {
        const message = messages[index];

        if (!message) return;

        clearTimeout(hideTimer);

        messageBox.textContent = message;

        chick.classList.remove("hide");
        chick.classList.remove("show");

        requestAnimationFrame(function () {
            chick.classList.add("show");
        });

        // تشغيل صوت الظهور فقط
        playAppearSound();

        // إخفاء الكتكوت بعد انتهاء مدة ظهوره
        hideTimer = setTimeout(function () {
            hideChick();
        }, 9500);
    }

    window.GesrChick = {
        celebrate: celebrate
    };
    celebrate(0);

    console.log("GESR Chick is ready 🐥");

})();