/* =====================================
   GESR - SOUND SYSTEM
   نظام الأصوات الأساسي
===================================== */

(function () {
    "use strict";

    // =====================================
    // AUDIO SETTINGS
    // =====================================

    let audioContext = null;

    // صوت النقرة ثابت ولا يتأثر بإعدادات الكتم
    const BUTTON_VOLUME = 0.08;

    // =====================================
    // CREATE AUDIO CONTEXT
    // =====================================

    function getAudioContext() {
        if (audioContext) {
            return audioContext;
        }

        const AudioContextClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContextClass) {
            return null;
        }

        audioContext = new AudioContextClass();

        return audioContext;
    }

    // =====================================
    // PLAY BUTTON CLICK SOUND
    // =====================================

    function playButtonClick() {
        try {
            const context = getAudioContext();

            if (!context) {
                return;
            }

            if (context.state === "suspended") {
                context.resume();
            }

            const oscillator = context.createOscillator();
            const gain = context.createGain();

            oscillator.type = "sine";

            oscillator.frequency.setValueAtTime(
                1000,
                context.currentTime
            );

            oscillator.frequency.exponentialRampToValueAtTime(
                650,
                context.currentTime + 0.045
            );

            gain.gain.setValueAtTime(
                0.0001,
                context.currentTime
            );

            gain.gain.exponentialRampToValueAtTime(
                BUTTON_VOLUME,
                context.currentTime + 0.005
            );

            gain.gain.exponentialRampToValueAtTime(
                0.0001,
                context.currentTime + 0.06
            );

            oscillator.connect(gain);
            gain.connect(context.destination);

            oscillator.start(context.currentTime);
            oscillator.stop(context.currentTime + 0.065);

        } catch (error) {
            console.warn("GESR button sound error:", error);
        }
    }

    // =====================================
    // DETECT ALL BUTTON CLICKS
    // =====================================

    document.addEventListener("click", function (event) {

        const button = event.target.closest(
            'button, [role="button"], a.main-button, a.nav-button'
        );

        if (!button) {
            return;
        }

        if (
            button.disabled ||
            button.getAttribute("aria-disabled") === "true"
        ) {
            return;
        }

        playButtonClick();

    }, true);

    // =====================================
    // PUBLIC SOUND API
    // =====================================

    window.GesrSound = {
        playButtonClick: playButtonClick
    };

})();