        const container = document.querySelector(".container");

        let currentAudio = null;
        let currentButton = null;

        container.addEventListener("click", function(e) {

            if (e.target.tagName !== "BUTTON") return;

            const button = e.target;
            const audio = button.nextElementSibling;

            // If the same audio is clicked
            if (currentAudio === audio) {

                if (audio.paused) {
                    audio.play();
                    button.textContent = "❚❚ Pause";
                    button.classList.add("playing");
                } else {
                    audio.pause();
                    button.textContent = "▶ Play";
                    button.classList.remove("playing");
                }

                return;
            }

            // Stop previously playing audio
            if (currentAudio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;

                currentButton.textContent = "▶ Play";
                currentButton.classList.remove("playing");
            }

            // Play selected audio
            currentAudio = audio;
            currentButton = button;

            audio.play()
                .then(() => {
                    button.textContent = "❚❚ Pause";
                    button.classList.add("playing");
                })
                .catch(error => {
                    console.error("Audio playback failed:", error);
                    button.textContent = "▶ Play";
                });

            // Reset button when audio ends
            audio.onended = function() {
                button.textContent = "▶ Play";
                button.classList.remove("playing");
                currentAudio = null;
                currentButton = null;
            };

        });