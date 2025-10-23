const dataProjects = [

    {
        channelName: "GreatStack",
        youtubeSrc: "https://www.youtube.com/@GreatStackDev",
        path: "Codes/great-stack/",
        projects: {
            js_30_day: [
                {
                    day: 1,
                    title: "Weather App #1",
                    link: "day-1-weather-app/index.html",
                },
                {
                    day: 2,
                    title: "To-Do List App #2",
                    link: "day-2-todo-list-app/index.html",
                },
                {
                    day: 4,
                    title: "Random Password Generator App #4",
                    link: "day-4-random-password-generator/index.html",
                },
                {
                    day: 5,
                    title: "Notes App #5",
                    link: "day-5-notes-app/index.html",
                },
                {
                    day: 6,
                    title: "Age Calculator App #6",
                    link: "day-6-age-calculator/index.html",
                },
                {
                    day: 7,
                    title: "Daily Quote App #7",
                    link: "day-7-daily-quote/index.html",
                },
                {
                    day: 8,
                    title: "QR Code App #8",
                    link: "day-8-qr-code/index.html",
                },
                {
                    day: 9,
                    title: "Toast Notification #9",
                    link: "day-9-toast-notification/index.html",
                },
                {
                    day: 10,
                    title: "Music Player #10",
                    link: "day-10-music-player/index.html",
                },
                {
                    day: 11,
                    title: "Stopwatch #11",
                    link: "day-11-stopwatch/index.html",
                },
                {
                    day: 12,
                    title: "Calculator #12",
                    link: "day-12-calculator/index.html",
                },
                {
                    day: 13,
                    title: "Popup #13",
                    link: "day-13-popup/index.html",
                },
                {
                    day: 14,
                    title: "Show/Hide Password #14",
                    link: "day-14-show-hide-password/index.html",
                },
                {
                    day: 15,
                    title: "Dark Theme #15",
                    link: "day-15-dark-theme/index.html",
                },
                {
                    day: 16,
                    title: "Form Validation #16",
                    link: "day-16-form-validation/index.html",
                },
                {
                    day: 17,
                    title: "Horizontal Scrolling #17",
                    link: "day-17-horizontal-scrolling/index.html",
                },
                {
                    day: 18,
                    title: "Email Subscription #18",
                    link: "day-18-email-subscription/index.html",
                },
                {
                    day: 19,
                    title: "Password Strength Checker #19",
                    link: "day-19-password-strength/index.html",
                },
                {
                    day: 20,
                    title: "Text to Speech #20",
                    link: "day-20-text-to-speech/index.html",
                },
                {
                    day: 21,
                    title: "Launching Countdown #21",
                    link: "day-21-launching-countdown/index.html",
                },
                {
                    day: 22,
                    title: "Image Transition #22",
                    link: "day-22-image-transition/index.html",
                },
                {
                    day: 23,
                    title: "Mini Calendar #22",
                    link: "day-23-mini-calendar/index.html",
                },
                {
                    day: 24,
                    title: "Select Menu Design #24",
                    link: "day-24-select-menu/index.html",
                },
                {
                    day: 25,
                    title: "Circular Progress Bar #25",
                    link: "day-25-circular-progress-bar/index.html",
                },
                {
                    day: 26,
                    title: "Pruduct Page #26",
                    link: "day-26-product-page/index.html",
                },
                {
                    day: 27,
                    title: "Crypto Currency #27",
                    link: "day-27-crypto-currency/index.html",
                },
                {
                    day: 28,
                    title: "Digital Clock #28",
                    link: "day-28-digital-clock/index.html",
                },
                {
                    day: 29,
                    title: "Drag and Drop #29",
                    link: "day-29-drag-and-drop/index.html",
                },
                {
                    day: 30,
                    title: "Image Search Engine #30",
                    link: "day-30-image-search-engine/index.html",
                },
            ]
        }
    },
]

const projectList = document.getElementById("project-list");
dataProjects.forEach((channel) => {
  const path = channel.path;

  const channelSection = document.createElement("section");
  channelSection.id = channel.youtubeSrc;
  channelSection.className =
    "flex flex-row gap-12 justify-start items-baseline";

  const projects = channel.projects;
  const projectSection = document.createElement("div");
  projectSection.className =
    "bg-transparent border border-[#fbbf24]/50 rounded-2xl xl:min-w-[700px] transition-all duration-300 h-full overflow-hidden p-6 gap-6 flex flex-col justify-start items-center shadow-[0_0_20px_rgba(251,191,36,0.15)]";

  const channelName = document.createElement("h2");
  channelName.textContent = channel.channelName;
  channelName.className =
    "text-4xl font-bold text-[#fbbf24] drop-shadow-[0_0_6px_rgba(251,191,36,0.3)]";
  channelSection.appendChild(projectSection);

  projectSection.appendChild(channelName);

  const wrap = document.createElement("div");
  wrap.className = "flex w-full flex-wrap gap-6 text-2xl";
  projectSection.appendChild(wrap);

  for (const projectType in projects) {
    if (Array.isArray(projects[projectType])) {
      projects[projectType].forEach((project) => {
        const projectLink = document.createElement("a");
        const buttonColor =
  "bg-[#2a1f4d]/30 hover:bg-[#2a1f4d]/60 hover:border-[#f59e0b]/70 hover:text-[#fbbf24] hover:shadow-[0_0_15px_rgba(251,191,36,0.25)] max-md:text-xs";
        projectLink.className = `flex w-auto text-center px-12 max-md:px-4 py-2 max-md:py-1 border border-transparent text-white transition-all duration-300 rounded-xl ${buttonColor}`;
        projectLink.style =
          "flex-grow: 1; box-sizing: border-box; text-decoration: none; align-items: center; justify-content: center; display: flex; height: 60px;";
        projectLink.href = `${path}${project.link}`;
        projectLink.textContent = `${project.title}`;

        wrap.appendChild(projectLink);
      });
    } else {
      const project = projects[projectType];
      const projectSection = document.createElement("div");
      projectSection.className =
        "bg-gradient-to-b from-[#1a1b2e]/80 to-[#2a1f4d]/80 border border-[#fbbf24]/40 transition-all duration-300 h-full max-w-[900px] overflow-hidden max-h-[80vh] p-6 rounded-2xl shadow-[0_0_15px_rgba(251,191,36,0.15)]";

      const projectLink = document.createElement("a");
      projectLink.href = `${path}${project.link}`;
      projectLink.textContent = `${project.title}`;
      projectLink.className =
        "text-[#fcd34d] hover:text-[#fbbf24] transition-colors duration-200 font-semibold";
      projectSection.appendChild(projectLink);
      channelSection.appendChild(projectSection);
    }
  }

  projectList.appendChild(channelSection);
});

