
/* ==========================================
   LOVEFLIX - ROMANTIC MEMORY EXPERIENCE
   MULTIPLE PHOTOS + VIDEOS PER EPISODE
========================================== */

(function () {

    "use strict";


    // ======================================
    // ELEMENTS
    // ======================================

    const profileScreen = document.getElementById("profileScreen");
    const mainScreen = document.getElementById("mainScreen");

    const memoryModal = document.getElementById("memoryModal");

    const modalTitle = document.getElementById("modalTitle");
    const modalMonth = document.getElementById("modalMonth");
    const modalDate = document.getElementById("modalDate");
    const modalMessage = document.getElementById("modalMessage");

    const modalGallery = document.getElementById("modalGallery");

    const closeModal = document.getElementById("closeModal");

    const heartContainer = document.getElementById("heartContainer");

    const imageFolder = document.body.dataset.images;
    const videoFolder = document.body.dataset.videos;


    // ======================================
    // YOUR PERSONAL MEMORIES
    // ADD YOUR PHOTOS AND VIDEOS HERE
    // ======================================

    const memories = {

        // ==================================
        // 02 MONTHS
        // ==================================

        month2: [

            {
                title: "Our First Beautiful Moments",
                date: "03 May 2026",

                image: "2 month/1.2.jpeg",

                description: "The beginning of our beautiful journey.",

                message: "I didn't know that one person could make so many ordinary moments feel so special. Every smile, every conversation and every little memory became precious because it was with you. ❤️",

                media: [

                    { type: "image", src: "2 month/1.1.jpeg" },
                    { type: "image", src: "2 month/1.2.jpeg" },
                    { type: "image", src: "2 month/1.3.jpeg" },

                    // Add more photos:
                    { type: "image", src: "2 month/1.4.jpeg" },
                    { type: "image", src: "2 month/1.6.jpeg" },

                    // Add a video:
                    { type: "video", src: "2 month/1.5.mp4" }

                ]

            },

            {
                title: "Your Smile, My Happiness",
                date: "10 July 2026",

                image: "2 month/2.1.jpeg",

                description: "A smile I never want to forget.",

                message: "Your smile is still one of my favourite things in this world. I hope I get to see it every single day.",

                media: [

                    { type: "image", src: "2 month/2.1.jpeg" },
                    { type: "image", src: "2 month/2.2.jpeg" },
                    { type: "image", src: "2 month/2.3.jpeg" },

                    // Add a video:
                    { type: "video", src: "2 month/2.4.mp4" }

                ]

            },

            {
                title: "The Little Things",
                date: "20 July 2026",

                image: "2 month/3.1.jpeg",

                description: "Small moments, big feelings.",

                message: "It is never about how big the moment is. It is about being together. And I love every little thing about us.",

                media: [

                    { type: "image", src: "2 month/3.1.jpeg" },
                    { type: "image", src: "2 month/3.2.jpeg" },
                    { type: "image", src: "2 month/3.3.jpeg" },
                    { type: "image", src: "2 month/3.4.jpeg" },

                    // Add a video:
                    { type: "video", src: "2 month/3.5.mp4" }

                ]

            }

        ],


        // ==================================
        // 04 MONTHS
        // ==================================

        month4: [

            {
                title: "Four Months of Us",
                date: "03 September 2026",

                image: "4 month/4.1.jpeg",

                description: "A little more love every day.",

                message: "Four months of laughter, understanding, care and countless beautiful memories. And somehow, I still find new reasons to love you every day.",

                media: [

                    { type: "image", src: "4 month/4.1.jpeg" },
                    { type: "image", src: "4 month/4.2.jpeg" },
                    { type: "image", src: "4 month/4.3.jpeg" },

                    // Add a video:
                    { type: "video", src: "4 month/4.4.mp4" }

                ]

            },

            {
                title: "Our Favourite Day",
                date: "12 September 2026",

                image: "4 month/5.0.jpeg",

                description: "A day I wish I could relive.",

                message: "If I could pause one moment and live in it a little longer, it would be a moment with you.",

                media: [
                    { type: "image", src: "4 month/5.2.jpeg" },
                    { type: "image", src: "4 month/5.3.jpeg" },
                    { type: "image", src: "4 month/5.4.jpeg" },

                    // Add a video:
                    { type: "video", src: "4 month/5.1.mp4" },
                    { type: "video", src: "4 month/5.5.mp4" }

                ]

            },

            {
                title: "My Safe Place",
                date: "22 September 2026",

                image: "4 month/6.0.jpeg",

                description: "Home feels like you.",

                message: "No matter how difficult the day becomes, talking to you makes everything feel a little better. Thank you for being my safe place.",

                media: [

                    { type: "image", src: "4 month/6.1.jpeg" },
                    { type: "image", src: "4 month/6.4.jpeg" },
                    // { type: "image", src: "4 month/5.4.jpeg" },

                    // Add a video:
                    { type: "video", src: "4 month/6.2.mp4" },
                    { type: "video", src: "4 month/6.3.mp4" },
                    { type: "video", src: "4 month/6.5.mp4" }

                ]

            }

        ],


        // ==================================
        // 06 MONTHS
        // ==================================

        month6: [

            {
                title: "Six Months, Infinite Love",
                date: "01 December 2026",

                image: "6 month/7.0.jpeg",

                description: "Half a year of our beautiful story.",

                message: "Six months down, a lifetime to go. I would choose you again in every lifetime, in every universe, and in every version of our story. ❤️",

                media: [

                    { type: "image", src: "6 month/7.0.jpeg" },
                    { type: "image", src: "6 month/7.1.jpeg" },
                    { type: "image", src: "6 month/7.2.jpeg" },
                    { type: "image", src: "6 month/7.3.jpeg" },
                    { type: "image", src: "6 month/7.4.jpeg" },
                    { type: "image", src: "6 month/7.5.jpeg" },

                    // { type: "video", src: "month6/video1.mp4" }

                ]

            },

            {
                title: "My Favourite Person",
                date: "12 November 2026",

                image: "6 month/8.0.jpeg",

                description: "My favourite notification and my favourite human.",

                message: "You are the person I want to share my happiest news with, my random thoughts with, and all the little details of my day with.",

                media: [

                    { type: "image", src: "6 month/8.0.jpeg" },
                    { type: "image", src: "6 month/8.1.jpeg" },
                    { type: "image", src: "6 month/8.2.jpeg" },
                    { type: "image", src: "6 month/8.4.jpeg" },
                    { type: "image", src: "6 month/8.5.jpeg" },
                    
                    { type: "video", src: "6 month/8.3.mp4" },
                    { type: "video", src: "6 month/8.6.mp4" },
                ]

            },

            // {
            //     title: "To Our Forever",
            //     date: "20 November 2026",

            //     image: "month6-3.jpg",

            //     description: "This is only the beginning.",

            //     message: "There are so many places to visit, so many memories to create, and so many beautiful days waiting for us. I cannot wait to experience them all with you.",

            //     media: [

            //         { type: "image", src: "month6-3.jpg" }

            //     ]

            // }

        ]

    };


    // ======================================
    // MEDIA PATH
    // ======================================

    function getMediaPath(item) {

        if (item.type === "video") {
            return videoFolder + item.src;
        }

        return imageFolder + item.src;

    }


    // ======================================
    // LOAD MEMORY CARDS
    // ======================================

    function loadMemories() {

        Object.keys(memories).forEach(function (month) {

            const container = document.getElementById(month);

            if (!container) return;

            container.innerHTML = "";

            memories[month].forEach(function (memory, index) {

                const card = document.createElement("article");

                card.className = "memory-card";

                card.tabIndex = 0;
                card.setAttribute("role", "button");

                const image = document.createElement("img");

                image.src = imageFolder + memory.image;
                image.alt = memory.title;
                image.loading = "lazy";

                image.onerror = function () {
                    image.alt = "Add your memory photograph: " + memory.image;
                };


                const info = document.createElement("div");

                info.className = "card-info";


                const label = document.createElement("span");

                label.textContent =
                    "EPISODE " + String(index + 1).padStart(2, "0");


                const title = document.createElement("h3");

                title.textContent = memory.title;


                const description = document.createElement("p");

                description.textContent = memory.description;


                const play = document.createElement("span");

                play.className = "card-play";

                play.textContent = "▶ WATCH MEMORY";


                info.appendChild(label);
                info.appendChild(title);
                info.appendChild(description);
                info.appendChild(play);

                card.appendChild(image);
                card.appendChild(info);


                // CLICK EPISODE TO OPEN ITS GALLERY

                card.addEventListener("click", function () {

                    openMemory(memory, month);

                });


                // KEYBOARD SUPPORT

                card.addEventListener("keydown", function (event) {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();

                        openMemory(memory, month);

                    }

                });


                container.appendChild(card);

            });

        });

    }


    // ======================================
    // PROFILE SELECTION
    // ======================================

    document.querySelectorAll(".profile").forEach(function (profile) {

        profile.addEventListener("click", function () {

            profileScreen.classList.add("hidden");

            mainScreen.classList.remove("hidden");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            createFloatingHearts();

        });

    });


    // ======================================
    // CHANGE PROFILE
    // ======================================

    document.getElementById("changeProfile").addEventListener(
        "click",
        function () {

            hideModal();

            mainScreen.classList.add("hidden");

            profileScreen.classList.remove("hidden");

            window.scrollTo(0, 0);

        }
    );


    // ======================================
    // START WATCHING
    // ======================================

    document.getElementById("startWatching").addEventListener(
        "click",
        function () {

            document.getElementById("memories").scrollIntoView({
                behavior: "smooth"
            });

            createFloatingHearts();

        }
    );


    // ======================================
    // OPEN EPISODE GALLERY
    // ======================================

    function openMemory(memory, month) {

        modalTitle.textContent = memory.title;

        modalDate.textContent = "📅 " + memory.date;

        modalMonth.textContent =
            month.replace("month", "MONTH ");

        modalMessage.textContent = memory.message;


        // CLEAR PREVIOUS EPISODE MEDIA

        modalGallery.innerHTML = "";


        // SUPPORT OLD DATA WITHOUT MEDIA ARRAY

        const mediaItems = memory.media || [
            { type: "image", src: memory.image }
        ];


        // CREATE ALL PHOTOS AND VIDEOS

        mediaItems.forEach(function (item, index) {

            const mediaCard = document.createElement("div");

            mediaCard.className = "gallery-item";


            if (item.type === "video") {

                const video = document.createElement("video");

                video.src = getMediaPath(item);

                video.controls = true;

                video.preload = "metadata";

                video.playsInline = true;

                video.setAttribute("controlsList", "nodownload");

                video.onerror = function () {

                    mediaCard.textContent =
                        "Video could not be loaded: " + item.src;

                };

                mediaCard.appendChild(video);

            }


            else {

                const image = document.createElement("img");

                image.src = getMediaPath(item);

                image.alt = memory.title + " - Photo " + (index + 1);

                image.loading = "lazy";

                image.addEventListener("click", function () {

                    window.open(image.src, "_blank");

                });

                image.onerror = function () {

                    image.alt = "Image not found: " + item.src;

                };

                mediaCard.appendChild(image);

            }


            modalGallery.appendChild(mediaCard);

        });


        memoryModal.classList.remove("hidden");

        document.body.style.overflow = "hidden";

    }


    // ======================================
    // CLOSE MODAL AND STOP VIDEOS
    // ======================================

    function hideModal() {

        if (!memoryModal) return;

        memoryModal.querySelectorAll("video").forEach(function (video) {

            video.pause();

            video.removeAttribute("src");

            video.load();

        });

        memoryModal.classList.add("hidden");

        document.body.style.overflow = "";

    }


    closeModal.addEventListener("click", hideModal);


    memoryModal.addEventListener("click", function (event) {

        if (event.target === memoryModal) {

            hideModal();

        }

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            hideModal();

        }

    });


    // ======================================
    // FLOATING HEART ANIMATION
    // ======================================

    function createFloatingHearts() {

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {

            return;

        }

        const heart = document.createElement("span");

        heart.className = "floating-heart";

        heart.textContent = "♥";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (12 + Math.random() * 18) + "px";

        const duration = 5 + Math.random() * 5;

        heart.style.animationDuration = duration + "s";

        heartContainer.appendChild(heart);

        heart.addEventListener("animationend", function () {

            heart.remove();

        }, { once: true });

    }


    // ======================================
    // PERIODIC FLOATING HEARTS
    // ======================================

    let heartInterval = null;

    function startHeartAnimation() {

        if (heartInterval) return;

        heartInterval = window.setInterval(function () {

            if (
                !mainScreen.classList.contains("hidden") &&
                !document.hidden
            ) {

                createFloatingHearts();

            }

        }, 1200);

    }

    startHeartAnimation();


    // ======================================
    // BACK TO TOP
    // ======================================

    document.getElementById("backToTop").addEventListener(
        "click",
        function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );


    // ======================================
    // INITIALIZE WEBSITE
    // ======================================

    loadMemories();

})();
