// Isolate the public narrative from the legacy application, admin and forms.
window.mountCompanyStory = function (host, { c, lang, go, view }, state) {
  const controller = new AbortController(),
    signal = controller.signal;
  const listen = (type, fn, options = {}) =>
    window.addEventListener(type, fn, { ...options, signal });
  const data = c.company,
    copy = data[lang];
  const escapeText = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (x) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[x],
    );
  const field = (key) =>
    escapeText(
      copy[key] || window.DreamPathContent.DEFAULT.company[lang][key],
    ).replaceAll("\n", "<br>");
  const safeUrl = (value) => escapeText(companyUrl(value));
  const trialUrl = new URL(
    companyUrl(data.trial) || window.DreamPathContent.DEFAULT.company.trial,
    location.origin,
  );
  if (["koreadreampath.com", "jimmypark.net"].includes(trialUrl.hostname))
    trialUrl.searchParams.set("lang", lang);
  const trial = escapeText(trialUrl.href);
  const routes = {
    home: "home",
    solutions: "solutions",
    about: "company",
    setukor: "setukor",
    institutions: "institutions",
    partners: "collaboration",
    contact: "inquiry",
  };
  const section = Object.keys(routes).find((k) => routes[k] === view) || "home";
  function navigate(key) {
    if (Object.hasOwn(routes, key)) go(routes[key], null, { lang });
  }
  const root = host.shadowRoot || host.attachShadow({ mode: "open" });
  if (!root.firstChild)
    root.innerHTML =
      '<link rel="stylesheet" href="/ui_kits/website/company-story.css"><div id="mount"><main id="bodyarea"></main><dialog id="dlg"></dialog></div>';
  const mount = root.getElementById("mount");
  root.addEventListener(
    "error",
    (e) => {
      if (e.target.matches?.(".portrait img")) e.target.remove();
    },
    { capture: true, signal },
  );
  root.addEventListener(
    "click",
    (event) => {
      const control = event.target.closest("[data-action]"),
        action = control?.dataset.action;
      if (action) {
        const match =
          /^(selectOffer|branding|model|pickCase|chooseProduct)\((\d+)\)$/.exec(
            action,
          );
        if (match)
          ({ selectOffer, branding, model, pickCase, chooseProduct })[match[1]](
            Number(match[2]),
          );
        else if (action === "draft()") draft();
        else if (action.includes("pilotInfo")) {
          event.preventDefault();
          $("pilotInfo")?.scrollIntoView();
        } else if (action.includes(".close()")) $("dlg").close();
      }
      const link = event.target.closest("a");
      const key = link?.getAttribute("href");
      if (key?.startsWith("#") && Object.hasOwn(routes, key.slice(1))) {
        event.preventDefault();
        navigate(key.slice(1));
      }
    },
    { signal },
  );
  const $ = (id) => root.getElementById(id),
    site = location.origin,
    mail = escapeText(window.companyContact(c)),
    pics = {
      uni: "/assets/company/story/lesson-f6851173f7c5.png",
      center: "/assets/company/story/lesson-880b74ff4ef8.png",
      tabletko: "/assets/company/story/lesson-dae03c893e1d.png",
      tableten: "/assets/company/story/lesson-0850867c46ca.png",
      ko: "/assets/company/story/lesson-82c089ebd358.png",
      en: "/assets/company/story/lesson-5c51e4dcdee3.png",
      art: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NDAgMzk2Ij4KPGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIHN0b3AtY29sb3I9IiNiMGNlZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM1MjY5Y2YiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGlkPSJzdGFyIiBkPSJNMCAtMTQgUTEgMCAxMiAwIFExIDEgMCAxNCBRLTEgMSAtMTIgMCBRLTEgLTEgMCAtMTQiIGZpbGw9IiM4MmM5ZmYiLz48ZyBpZD0idHJlZSI+PHBhdGggZmlsbD0iIzY5ODZkZiIgZD0iTTAgMFEtMjQgMCAtMTQgLTQzUTAgLTEwNSAxNCAtNDNRMjQgMCAwIDAiLz48cGF0aCBzdHJva2U9IiMxOTI2NjMiIHN0cm9rZS13aWR0aD0iMyIgZD0iTTAgOFYtMzhsLTgtOU0wLTIwbDgtMTAiLz48L2c+PC9kZWZzPgo8Y2lyY2xlIGN4PSIyODAiIGN5PSIyMDYiIHI9IjE3NCIgZmlsbD0idXJsKCNnKSIgb3BhY2l0eT0iLjQ4Ii8+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYzhlMGZmIiBvcGFjaXR5PSIuNDUiPjxlbGxpcHNlIGN4PSIyODAiIGN5PSIyMDYiIHJ4PSI5OSIgcnk9IjE3NCIvPjxwYXRoIGQ9Ik0xMTcgMTQ1SDQ0MU0xMDYgMjA2SDQ1NE0yODAgMzJWMjk4TTE0OSA5M0g0MTEiLz48L2c+CjxwYXRoIGQ9Ik00MyAyNzlRMTIwIDExOSAyNTEgMjMzUTM5OSA5OCA1MjAgMjc3TDQ1NiAzMTlIMTAyIiBmaWxsPSIjNDE1ZGM2Ii8+CjxwYXRoIGQ9Ik02MSAyMjBDLTggODYgMjcyIDE1MiAxNzggNzFDMTE5IDI0IDQyIDE3MCAzODAgNzciIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2Q4ZWJmZiIgc3Ryb2tlLXdpZHRoPSIyLjUiIHN0cm9rZS1kYXNoYXJyYXk9IjYgNyIvPgo8cGF0aCBkPSJNMzUwIDY1TDQ3NCAxOUw0MTcgMTExTDM5NyA3OFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMzk3IDc4TDQ3NCAxOUw0MDcgODVMMzkwIDEwNloiIGZpbGw9IiM4MmM5ZmYiLz48cGF0aCBkPSJNMzkwIDEwNkw0MDcgODVMNDE0IDk2WiIgZmlsbD0iI2JkZDdmZiIvPgo8dXNlIGhyZWY9IiNzdGFyIiB4PSI3OCIgeT0iNjMiLz48dXNlIGhyZWY9IiNzdGFyIiB4PSI0ODAiIHk9IjE1MSIvPjx1c2UgaHJlZj0iI3N0YXIiIHg9IjI0NiIgeT0iNDYiLz4KPHBhdGggZmlsbD0iI2U3ZWZmZiIgZD0iTTEwMSAyMzFINDI3VjMxM0gxMDFaIi8+PHBhdGggZmlsbD0iIzFlMjc1ZiIgZD0iTTkxIDIzMEg0MzdWMjM5SDkxWiIvPjxwYXRoIGZpbGw9IiNmN2Y4ZmEiIGQ9Ik0xNzcgMjExTDI2NCAxNTdMMzUxIDIxMVYzMTZIMTc3WiIvPjxwYXRoIGZpbGw9IiM4MmM5ZmYiIGQ9Ik0xNjEgMjExTDI2NCAxNDVMMzY3IDIxMUgzNDFMMjY0IDE2NEwxODcgMjExWiIvPjxjaXJjbGUgY3g9IjI2NCIgY3k9IjE5MyIgcj0iMTEiIGZpbGw9IiMyZDNhOGMiLz48cGF0aCBmaWxsPSIjMWIyNTYzIiBkPSJNMTc1IDIxM0gzNTNWMjIySDE3NVpNMjM4IDMxNVYyNjlBMjYgMjYgMCAwIDEgMjkwIDI2OVYzMTVaIi8+PHBhdGggZD0iTTE5MyAyMjlWMzA4TTIxNyAyMjlWMzA4TTMxMSAyMjlWMzA4TTMzNSAyMjlWMzA4IiBzdHJva2U9IiM5ZWI0ZmEiIHN0cm9rZS13aWR0aD0iMTAiLz48cGF0aCBkPSJNMTIzIDI0OVYzMDBNMTQ5IDI0OVYzMDBNMzc5IDI0OVYzMDBNNDA1IDI0OVYzMDAiIHN0cm9rZT0iIzMwNDQ5YiIgc3Ryb2tlLXdpZHRoPSIxNCIvPgo8dXNlIGhyZWY9IiN0cmVlIiB4PSI4MyIgeT0iMzAzIi8+PHVzZSBocmVmPSIjdHJlZSIgeD0iNDQxIiB5PSIzMDIiLz4KPHBhdGggZD0iTTQyIDMwMFExMzYgMjc5IDI2NCAzMjlRMzgyIDI4MSA0OTQgMzAwTDUwNiAzMzZRMzYyIDMyMSAyNjQgMzcyUTEyOCAzMjMgMzAgMzM2WiIgZmlsbD0iIzgyYzlmZiIvPjxwYXRoIGQ9Ik00NSAyODdRMTU4IDI3MCAyNjQgMzI0UTM3NiAyNzAgNDg2IDI4N0w0OTQgMzI0UTM3NSAzMDIgMjY0IDM1N1ExMzYgMzA0IDM4IDMyNFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjY0IDMyNFEzNzggMjY5IDQ4NiAyODdMNDk0IDMyNFEzNzUgMzAyIDI2NCAzNTdaIiBmaWxsPSIjZThlYmY4Ii8+CjxwYXRoIGQ9Ik0zNTcgMTIzaDc0YTIwIDIwIDAgMCAxIDIwIDIwdjMzYTIwIDIwIDAgMCAxLTIwIDIwaC0yOWwtMjMgMjB2LTIwaC0yMmEyMCAyMCAwIDAgMS0yMC0yMHYtMzNhMjAgMjAgMCAwIDEgMjAtMjAiIGZpbGw9IiNiZGRmZmYiLz48dGV4dCB4PSIzOTQiIHk9IjE3NCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIzOSIgZm9udC13ZWlnaHQ9IjgwMCIgZmlsbD0iIzE0MWI0NSI+7ZWc6riAPC90ZXh0Pjwvc3ZnPg==",
    };
  let org = state.org || 0,
    part = state.part || 0,
    product = 1;
  for (const [key, name] of Object.entries({
    tabletko: "tabletKo",
    tableten: "tabletEn",
    ko: "koreanScreen",
    en: "englishScreen",
  }))
    pics[key] = safeUrl(data[name]) || pics[key];
  const t = (k, e) => (lang === "ko" ? k : e),
    route = () => section,
    ext = (p) => site + p + "?lang=" + lang,
    learn = () => trial;
  const btn = (url, label, alt = false) =>
    '<a class="btn ' +
    (alt ? "outline" : "") +
    '" href="' +
    url +
    '">' +
    label +
    " <span aria-hidden=true>" +
    (url.startsWith("#") ? "→" : "↗") +
    "</span></a>";
  const actions = (...a) => "<div class=actions>" + a.join("") + "</div>",
    tag = (x) => "<small class=tag>" + x + "</small>",
    grid = (a, b) =>
      "<div class=grid><div>" + a + "</div><div>" + b + "</div></div>",
    block = (s, c = "") =>
      '<section class="block ' +
      c +
      '"><div class=wrap>' +
      s +
      "</div></section>",
    title = (a, b, c) =>
      tag(a) + "<h2>" + b + "</h2>" + (c ? "<p>" + c + "</p>" : ""),
    intro = (a, b, c) =>
      "<section class=intro><div class=wrap>" +
      tag(a) +
      "<h1>" +
      b +
      "</h1><p>" +
      c +
      "</p></div></section>",
    steps = (rows) =>
      "<div class=steps>" +
      rows
        .map(
          ([h, p], i) =>
            "<div class=step><strong>0" +
            (i + 1) +
            "</strong><h3>" +
            h +
            "</h3><p>" +
            p +
            "</p></div>",
        )
        .join("") +
      "</div>",
    faq = (a) =>
      a
        .map(
          ([h, p]) =>
            "<details><summary>" + h + "</summary><p>" + p + "</p></details>",
        )
        .join("");
  const tabs = (items, val, fn) =>
    "<div class=tabs>" +
    items
      .map(
        (x, i) =>
          '<button aria-pressed="' +
          (i === val) +
          '" data-action="' +
          fn +
          "(" +
          i +
          ')">' +
          x +
          "</button>",
      )
      .join("") +
    "</div>";
  const inst = () => t("기관 도입", "For institutions"),
    partners = () => t("파트너십", "Partnerships"),
    pilot = () =>
      data.accepting
        ? btn(ext("/setukor/pilot"), escapeText(copy.apply))
        : "<p>" + escapeText(copy.closed) + "</p>",
    proposal = () =>
      '<button class=btn data-action="draft()">' +
      t("협력 문의 작성", "Draft an inquiry") +
      " →</button>";
  const artwork = [
    "/assets/company/story/icon-87fba0b6b.svg",
    "/assets/company/story/icon-00daa638e.svg",
    "/assets/company/story/icon-4b880360b.svg",
  ];
  function selectOffer(index) {
    state.part = part = index;
  }
  function mission() {
    return (
      '<section class="wrap illustrated">' +
      tag("What we do") +
      "<div class=teamhead><h2>" +
      t("협력 기관에 제공하는 서비스", "How we support partners") +
      '</h2><a href="#about">' +
      t("회사 소개", "About us") +
      " →</a></div><div class=triptych>" +
      t(
        [
          ["국제교육 연계", "해외 청년과 한국 대학의 온라인 수업을 잇습니다."],
          ["수업 설계", "생활 속 대화를 듣고 말하고 쓰는 수업으로 만듭니다."],
          [
            "학습 플랫폼 운영",
            "기관별 학습 화면과 계정, 참여 현황을 관리합니다.",
          ],
        ],
        [
          [
            "International education",
            "We help students abroad access online courses at Korean universities.",
          ],
          [
            "Course design",
            "We turn everyday conversations into listening, speaking and writing practice.",
          ],
          [
            "Platform operations",
            "We set up branded learning spaces, manage accounts and report on participation.",
          ],
        ],
      )
        .map(
          ([a, b], i) =>
            '<a href="#partners" data-action="selectOffer(' +
            [0, 1, 2][i] +
            ')"><figure><img alt="" src="' +
            offerArt[i] +
            '"></figure><h3>' +
            a +
            " <span>→</span></h3><p>" +
            b +
            "</p></a>",
        )
        .join("") +
      "</div></section>"
    );
  }
  function home() {
    return (
      '<div class=runway><section class=mast><svg viewBox="0 0 1920 820" class="air" aria-hidden="true"><defs><linearGradient id="fade" x1="0" x2="1"><stop stop-color="#ff9e70" stop-opacity="0"/><stop offset=".7" stop-color="#ffa34c"/><stop offset="1" stop-color="#fffad1"/></linearGradient><linearGradient id="sheet" x2=".7" y2="1"><stop stop-color="#ffcaa5"/><stop offset=".55" stop-color="#fffdfa"/><stop offset="1" stop-color="#dfb7a2"/></linearGradient><linearGradient id="shade1" x2=".3" y2="1"><stop stop-color="#4b4866"/><stop offset="1" stop-color="#ffb785"/></linearGradient><linearGradient id="wing" x2=".3" y2="1"><stop stop-color="#fff5e8"/><stop offset=".65" stop-color="#f4dece"/><stop offset="1" stop-color="#c49e99"/></linearGradient><path id="arc" fill="none" stroke="url(#fade)" stroke-width="3"/></defs><use href="#arc" style="filter:blur(7px);stroke-width:12"/><use href="#arc"/><g id="jet"><circle fill="#ff9341" r="17" style="filter:blur(12px)"/><circle r="5" fill="#fffad3"/><polygon points="619,-289 -38,-170 37,-118" fill="url(#wing)" stroke="#fff1dc"/><polygon points="619,-289 37,-118 0,0" fill="url(#shade1)"/><polygon points="619,-289 0,0 104,-44" fill="#58435a"/><polygon points="619,-289 104,-44 175,0" fill="url(#sheet)" stroke="#ffdfb0" stroke-width="1.6"/></g></svg><div class=wrap><div>' +
      tag("Korea Dream Path") +
      "<h1>" +
      field("storyTitle") +
      "<br>" +
      field("storyAccent") +
      "</h1><p>" +
      // Keep words separated when the mobile layout hides English line breaks.
      (lang === "en" ? field("storyIntro").replaceAll("<br>", " <br>") : field("storyIntro")) +
      "</p>" +
      actions(
        btn("#institutions", t("기관 도입 안내", "For institutions")),
        btn("#partners", t("파트너십 살펴보기", "Explore partnerships"), true),
      ) +
      "</div></div><small class=credit>" +
      t("AI로 제작한 이미지", "AI-generated image") +
      "</small><span class=cue>↓ &nbsp; " +
      t("스크롤해서 날려보세요", "Scroll to fly") +
      "</span></section></div>" +
      '<section class="wrap field"><div>' +
      tag("About Korea Dream Path") +
      "<h2>" +
      field("storyAbout") +
      "</h2><p>" +
      t(
        "해외에 사는 학생은 한국 대학의 강의를 어디서 들을 수 있을까요? 한국에 온 유학생은 병원에서 아픈 곳을 어떻게 설명할까요?",
        "How can a student abroad take a course at a Korean university? Once in Korea, how do they tell a doctor where it hurts?",
      ) +
      "</p><p>" +
      t(
        "코리아드림패스는 대학과 함께 온라인 수업을 기획하고, 한국 생활에 필요한 대화를 교재로 만듭니다. 수업을 여는 기관에는 학습 플랫폼과 운영 지원을 제공합니다.",
        "At Korea Dream Path, we work with universities to design online courses and turn everyday conversations into Korean lessons. We also build and run the platforms our partners use to teach.",
      ) +
      '</p><a class=more href="#about">' +
      t("코리아드림패스 소개", "About Korea Dream Path") +
      ' →</a></div><figure><img alt="' +
      t(
        "노트북을 보며 함께 공부하는 세 사람",
        "Three learners studying together at a laptop",
      ) +
      '" src="' +
      safeUrl(data.storyPhoto) +
      '"><figcaption>' +
      t(
        "AI로 제작한 교육 장면입니다. 실제 수강생 사진이 아닙니다.",
        "AI-generated scene. The people shown are not actual students of our programs.",
      ) +
      "</figcaption></figure></section>" +
      '<section class="showcase"><div class="wrap"><div class="showgrid">' +
      ["Dream Path", "SetuKOR"]
        .map(
          (v, i) =>
            '<a class="showitem" href="' +
            (i ? "#setukor" : "#solutions") +
            '">' +
            tag(i ? "Korean language platform" : "International education") +
            "<h2>" +
            v +
            "</h2><p>" +
            field(i ? "storySetu" : "storyDream") +
            "</p><figure>" +
            (i
              ? '<div class=devices><img alt="" src="' +
                pics["tablet" + lang] +
                '"><img alt="" src="' +
                pics[lang] +
                '"></div>'
              : '<img alt="" src="' + pics.art + '">') +
            "</figure><strong>" +
            t(
              ["대학 교육과정 알아보기", "실제 수업 살펴보기"],
              ["Explore university study", "See sample lessons"],
            )[i] +
            " →</strong></a>",
        )
        .join("") +
      "</div></div></section>" +
      '<section class="doors wrap">' +
      tag("Work with us") +
      "<h2>" +
      t("기관 도입과 사업 협력", "Two ways to work with us") +
      '</h2><div class="paths"><a href="#institutions">' +
      tag("For institutions") +
      "<h2>" +
      field("storyPilot") +
      "</h2><p>" +
      (data.accepting ? field("storyTerms") : field("closed")) +
      '</p><div class=sample><img src="' +
      pics.uni +
      '" alt=""><img src="' +
      pics.center +
      '" alt=""></div><small>' +
      t(
        "가상 대학과 외국인지원센터의 적용 예시",
        "Branding examples for two fictional institutions",
      ) +
      '</small></a><a href="#partners">' +
      tag("For partners") +
      "<h2>" +
      field("storyPartners") +
      "</h2><p>" +
      t(
        "대학 연계부터 교재 제작, 학습 플랫폼 운영까지",
        "University partnerships, course materials and online delivery",
      ) +
      '</p><svg class="networkArt" viewBox="0 0 620 438" aria-hidden="true"><defs><linearGradient id="netBlue" x2=".4" y2="1"><stop stop-color="#a4c8ff"/><stop offset="1" stop-color="#4164c7"/></linearGradient><linearGradient id="netFace" x2="1" y2="1"><stop stop-color="#314eaf"/><stop offset="1" stop-color="#14265d"/></linearGradient><linearGradient id="netPaper" x2=".5" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#d5e6ff"/></linearGradient><path id="sparkA" fill="#517eee" d="M0-12Q0 0 12 0Q0 0 0 12Q0 0-12 0Q0 0 0-12"/></defs><ellipse cx="319" cy="378" rx="276" ry="21" fill="#bfd3fa" opacity=".56"/><g class="atlasA"><circle cx="312" cy="213" r="173" fill="url(#netBlue)"/><g fill="none" stroke="#e0efff" stroke-width="1.2" opacity=".64" transform="rotate(-15 312 213)"><ellipse cx="312" cy="213" rx="100" ry="173"/><ellipse cx="312" cy="213" rx="173" ry="75"/><path d="M139 213H485M312 40V386"/></g></g><use href="#sparkA" x="108" y="120"/><use href="#sparkA" x="534" y="176"/><use href="#sparkA" x="251" y="23"/><path d="M59 290Q122 208 214 252T387 243Q459 186 567 318L551 362 56 359Z" fill="#658ded"/><path d="M38 352Q129 249 261 317Q354 252 576 337L581 371H39Z" fill="#395ab8"/><path class="skyline" d="M110 224C63 71 421 57 327 158S206 165 467 69" fill="none" stroke="#29499f" stroke-dasharray="6 7" stroke-width="2.5"/><g class="wingA"><path d="M399 57 536 21 461 118 446 76Z" fill="#203a8f"/><path d="M446 76 536 21 457 83 432 108Z" fill="#89b7fe"/><path d="M457 83 536 21 461 118Z" fill="#5377dc"/><path d="M432 108 457 83 460 97Z" fill="#2a4597"/></g><g class="uniA"><path fill="#182d76" d="M48 277H295V361H48Z"/><path fill="#abcaff" d="M57 286h228v72H57Z"/><path stroke="white" stroke-width="9" d="M72 292V349M93 292V349M249 292V349M269 292V349"/><path fill="#fff" d="M101 264H245V361H101Z"/><path fill="#1d368a" d="M75 266 172 198 272 266Z"/><path fill="#fff" d="M99 263 172 212 247 263Z"/><circle cx="172" cy="241" r="10" fill="#314bac"/><path stroke="#95b5f7" stroke-width="10" d="M118 277V351M137 277V351M207 277V351M226 277V351"/><path d="M153 360V309A19 19 0 0 1 191 309V360Z" fill="#284598"/><path fill="#eaf3ff" d="M43 357H298V369H43Z"/><path fill="#263d91" d="M33 369H306V378H33Z"/></g><g class="pcA"><rect x="327" y="211" width="238" height="156" rx="13" fill="url(#netFace)"/><rect x="338" y="222" width="216" height="132" rx="6" fill="url(#netPaper)"/><path fill="#779ef3" d="M370 260Q410 251 446 269Q482 251 522 260V323Q484 319 446 336Q406 319 370 323Z"/><path d="M376 249Q413 246 446 263V328Q412 309 376 313Z" fill="white"/><path d="M446 263Q485 245 516 249V313Q479 310 446 328Z" fill="#b9d6ff"/><path d="M388 269l42 8M388 281l42 8M388 293l42 8M462 278l42-9M462 290l42-9M462 302l42-9" stroke="#739cec" stroke-width="4" stroke-linecap="round"/><path d="M305 363H587Q585 380 562 380H329Q307 380 305 363Z" fill="#233d8c"/><path d="M412 363H480L473 370H419Z" fill="#8baffa"/></g></svg></a></div></section>' +
      mission() +
      block(
        "<div class=teamhead><h2>" +
          t("함께하는 사람들", "Our people") +
          '</h2><a href="#about">' +
          t("회사 소개", "About us") +
          " →</a></div>" +
          people(),
        "teamblock",
      ) +
      '<section class="reach"><div class=wrap><div>' +
      tag("Contact") +
      "<h2>" +
      field("storyContact") +
      '</h2><a href="mailto:' +
      mail +
      '">' +
      mail +
      "</a></div>" +
      actions(
        btn("#institutions", t("기관 도입 문의", "Institutional pilot")),
        btn("#partners", t("사업 협력 제안", "Propose a partnership"), true),
      ) +
      "</div></section>"
    );
  }
  const profiles = [
    [
      "박지민",
      "Jimmy Park",
      "대표 · 사업 총괄",
      "Chief Executive Officer",
      "국제 교육 프로젝트와 방과후 교사 관리 플랫폼 개발 경험을 바탕으로 코리아드림패스의 사업과 교육기관 협력을 총괄합니다.",
      "Jimmy leads KoreaDreamPath and its work with educational institutions. His experience includes international education projects and developing a platform for after-school instructors.",
      "/uploads/img/192e1cace7571f07123484de.jpg",
      "50% 0%",
    ],
    [
      "김승수",
      "Sonny Kim SeungSu",
      "국제교육 디렉터 · 교수",
      "Director & Professor of International Education",
      "파키스탄에서 교육기관을 이끌었으며 해외 금융·IT 분야에서 근무했습니다. 한국어교원 자격을 갖추고 SetuKOR의 한국어와 영어 콘텐츠를 감수합니다.",
      "Sonny led an educational institution in Pakistan and worked in finance and IT abroad. A qualified Korean language teacher, he reviews Korean and English content for SetuKOR.",
      "/uploads/img/6637b232bd668701024cfe07.jpg",
      "57% 0%",
    ],
    [
      "임병기",
      "Bluse Lim",
      "글로벌 파트너십 개발",
      "Global Partnership Development",
      "해외 교육기관과 협력해 한국어 학습자가 한국에서 진학과 취업을 준비할 수 있도록 돕습니다. 한국어 교육과 국제 교류를 연계하는 협력 사업을 발굴합니다.",
      "Bluse develops international partnerships that connect Korean language learners with study and career opportunities in Korea through language education and cultural exchange.",
      "/uploads/img/fd17e08fa932a2b6e9d0367e.jpg",
      "50% 0%",
    ],
  ];
  const regional = [
    [
      "Dr. Atif Abdelmageed",
      "Dr. Atif Abdelmageed",
      "아랍 지역 앰배서더",
      "Arab region · Regional Ambassador",
      "의료와 인도주의 분야에서 활동하며 국제 교육과 지역 간 기관 협력을 지원합니다.",
      "A medical practitioner and humanitarian specialist, Dr. Abdelmageed connects institutions across regions through international training and cooperation.",
      "/uploads/img/59f565862ae1dee1304ba4d4.jpg",
      "50% 0%",
    ],
    [
      "Dr. Saad Waqas",
      "Dr. Saad Waqas",
      "파키스탄 앰배서더",
      "Pakistan · Regional Ambassador",
      "스카우트 지도자이자 교육자로서 청소년 리더십 교육과 지역사회 참여를 지원합니다.",
      "A Scouting executive and trainer, Dr. Waqas supports youth leadership and community engagement.",
      "/uploads/img/d3acdc7c90beacffc082d175.jpg",
      "50% 24%",
    ],
    [
      "Mr. M.A.K. Mecci",
      "Mr. M.A.K. Mecci",
      "인도 앰배서더",
      "India · Regional Ambassador",
      "50년 이상 스카우트 활동에 참여하며 아시아·태평양 지역의 청소년 리더십과 평생교육을 지원해 왔습니다.",
      "With over five decades in Scouting, Mr. Mecci supports youth leadership and lifelong learning across the Asia-Pacific region.",
      "/uploads/img/2c3b20f1eff418501493c318.jpg",
      "50% 0%",
    ],
  ];
  const members = (c.project_team?.sections || []).flatMap(
    (x) => x.members || [],
  );
  const withPhoto = (row) => {
    const entry = members.find(
      (m) => m.image === row[6] || m.name_en?.includes(row[1]),
    );
    if (entry?.image) row[6] = entry.image;
    return row;
  };
  const team = profiles.map(withPhoto),
    ambassadors = regional.map(withPhoto);
  function people(full = false) {
    function group(rows, leaders) {
      return (
        '<div class="people ' +
        (leaders ? "leaders" : "ambassadors") +
        '">' +
        rows
          .map(
            ([name, roman, role, roleEn, koBio, enBio, pic, pos]) =>
              '<article class="person"><div class="portrait"><span aria-hidden="true">' +
              (leaders ? name[0] : name.split(" ")[1][0]) +
              '</span><img alt="" referrerpolicy="no-referrer" style="object-position:' +
              pos +
              '" src="' +
              safeUrl(pic) +
              '" ></div><div><h3>' +
              t(name, roman) +
              (leaders && full
                ? '<span class="roman">' + t(roman, name) + "</span>"
                : "") +
              "</h3><b>" +
              t(role, roleEn) +
              "</b></div>" +
              (full ? "<p>" + t(koBio, enBio) + "</p>" : "") +
              "</article>",
          )
          .join("") +
        "</div>"
      );
    }
    return (
      (full ? "<h2>" + t("운영진", "Leadership team") + "</h2>" : "") +
      group(team, true) +
      (full
        ? "<h2>" + t("지역 앰배서더", "Regional ambassadors") + "</h2>"
        : "") +
      group(ambassadors, false)
    );
  }
  function solutions() {
    if (!product) return "<div class=sk><div id=product></div></div>";
    return block(
      "<div id=solutions>" +
        title(
          "Our solutions",
          t("코리아드림패스의 교육 서비스", "Our education services"),
        ) +
        "<div id=product></div></div>",
      "soft",
    );
  }
  function chooseProduct(index) {
    navigate(index ? "setukor" : "solutions");
  }
  function productView(n) {
    if (!n) {
      $("product").innerHTML = showSetu();
      pickCase(0);
      return;
    }
    $("product").innerHTML =
      tabs(["Dream Path", "SetuKOR"], 1 - n, "chooseProduct") +
      grid(
        "<h3>" +
          t(
            "해외에서 만나는 한국 대학",
            "Study at a Korean university from abroad",
          ) +
          "</h3><p>" +
          t(
            "현지 교육기관이 학습자를 추천하면 모집 기간에 희망 과정을 선택해 지원합니다. 선발된 학습자는 거주하는 곳에서 한국 대학의 온라인 수업에 참여합니다. 모집 일정과 장학 조건은 프로그램별 공지를 확인하세요.",
            "Local partners nominate learners, who then apply during an open intake. Accepted students attend online courses at Korean universities from their home countries. Check each announcement for dates and scholarships.",
          ) +
          "</p>" +
          actions(
            btn(
              ext("/dream-path"),
              t("참여 방법 알아보기", "How to take part"),
            ),
            btn("#partners", t("대학 협력", "Academic partnerships"), true),
          ),
        '<div class=course><img src="' + pics.art + '" alt=""></div>',
      );
  }
  const scenes = [
    [
      "병원 진료",
      "At the clinic",
      "의사에게 통증을 설명할 때",
      "Tell the doctor what hurts",
      "어디가 아픈지, 언제부터 아팠는지, 어제와 비교해 어떤지 차례로 말해 봅니다.",
      "Start with where it hurts. Then say when the pain began and whether it’s getting worse.",
      [
        [10, "오른쪽 어깨가 아파요."],
        [11, "어제 저녁부터 아팠어요."],
        [12, "오늘은 어제보다 더 아파요."],
      ],
      [
        "My right shoulder hurts.",
        "It started hurting last night.",
        "It hurts more today than it did yesterday.",
      ],
    ],
    [
      "휴대전화 개통",
      "Phone plans",
      "휴대전화 매장에서 요금제를 고를 때",
      "Choose a phone plan",
      "개통에 필요한 서류를 먼저 묻고, 요금제를 비교한 뒤 추가 비용이 있는지 확인합니다.",
      "Ask what to bring, compare plans and check for extra fees before you sign up.",
      [
        [2, "개통할 때 어떤 서류가 필요한가요?"],
        [3, "요금제를 비교해 주세요."],
        [6, "추가 요금이 있나요?"],
      ],
      [
        "What documents do I need to sign up?",
        "Could you compare the plans for me?",
        "Are there any extra charges?",
      ],
    ],
    [
      "집 구하기",
      "Housing",
      "방을 계약하기 전에",
      "Find out what the rent covers",
      "보증금과 월세를 구분해 묻고, 관리비에 무엇이 포함되는지 확인합니다. 전기 요금도 따로 물어보세요.",
      "Get a breakdown of rent, the deposit and monthly building fees. Find out which bills you’ll pay separately.",
      [
        [11, "보증금과 월세를 따로 알려 주세요."],
        [12, "관리비에 어떤 항목이 포함되나요?"],
        [13, "전기 요금은 별도로 내나요?"],
      ],
      [
        "How much is the deposit, and how much is the monthly rent?",
        "What’s included in the building fees?",
        "Do I pay for electricity separately?",
      ],
    ],
    [
      "입사 준비",
      "Starting a job",
      "근로계약서를 읽다가 궁금한 점이 생겼을 때",
      "Ask about an employment contract",
      "계약서에서 이해하기 어려운 부분을 짚어 설명을 부탁하고, 급여 항목과 지급일을 확인합니다.",
      "Ask someone to walk you through the contract, explain a pay item and tell you when you’ll get paid.",
      [
        [11, "계약서 내용을 설명해 주세요."],
        [12, "이 급여 항목은 무슨 뜻인가요?"],
        [13, "급여는 언제 지급되나요?"],
      ],
      [
        "Could you explain the contract to me?",
        "What does this item on my payslip mean?",
        "When do I get paid?",
      ],
    ],
  ];
  function pickCase(n) {
    let c = scenes[n];
    root
      .querySelectorAll("#sceneNav button")
      .forEach((x, i) => x.setAttribute("aria-pressed", n === i));
    $("sceneBody").innerHTML =
      "<div>" +
      tag(t("수업 예시", "Sample lessons")) +
      "<h3>" +
      t(c[2], c[3]) +
      "</h3><p>" +
      t(c[4], c[5]) +
      "</p></div><div>" +
      c[6]
        .map(
          ([num, phrase], i) =>
            "<div class=phrase><small>" +
            t(num + "강", "Lesson " + num) +
            "</small><div><strong lang=ko>" +
            phrase +
            "</strong>" +
            (lang === "en" ? "<p>" + c[7][i] + "</p>" : "") +
            "</div></div>",
        )
        .join("") +
      "</div>";
  }
  function showSetu() {
    const ko = lang === "ko";
    const hero =
      '<section class="skTop"><div class=wrap>' +
      tabs(["Dream Path", "SetuKOR"], 1, "chooseProduct") +
      grid(
        tag("Korea Dream Path　 /　 SetuKOR") +
          "<h1>" +
          t(
            "병원에 가기 전,<br>이렇게 말해 보세요.",
            "How do you tell a doctor<br>where it hurts?",
          ) +
          "</h1><p class=answer lang=ko>“오른쪽 어깨가 아파요.”</p>" +
          (ko ? "" : "<div class=meaning>My right shoulder hurts.</div>") +
          "<p>" +
          t(
            "“언제부터 아프셨어요?” 의사가 다시 물으면 어떻게 답할까요? SetuKOR에서는 아픈 곳을 말하는 법부터 어제와 오늘의 통증을 비교하는 표현까지 익힙니다.",
            "You’ve told the doctor where it hurts. Then the doctor asks, “When did it start?” With SetuKOR, you can practise what to say next, too.",
          ) +
          "</p><p>" +
          t(
            "영어와 우르두어 중 편한 언어로 뜻을 확인하고, 한국어 예문을 들으며 소리 내어 따라 해 보세요.",
            "SetuKOR helps people living in Korea rehearse everyday conversations. They can follow explanations in English or Urdu, listen to the Korean and say it aloud.",
          ) +
          "</p>" +
          actions(
            btn(
              learn(),
              t("언어 선택 후 무료 체험", "Choose a language to try SetuKOR"),
            ),
            '<a class="btn outline" href="#pilotInfo" data-action="event.preventDefault();root.getElementById(&quot;pilotInfo&quot;).scrollIntoView()">' +
              t("기관 도입 안내", "For institutions") +
              " ↓</a>",
          ),
        '<figure><a class=devices href="' +
          learn() +
          '"><img src="' +
          pics["tablet" + lang] +
          '" alt="' +
          t("태블릿으로 예문 듣기", "Tablet lesson") +
          '"><img src="' +
          pics[lang] +
          '" alt="' +
          t("휴대전화로 발음 확인하기", "Phone lesson") +
          '"></a><figcaption>' +
          t(
            "병원·약국 과정 10강　·　아픈 곳 설명하기",
            "Lesson 10　·　Describing pain at the clinic",
          ) +
          "</figcaption></figure>",
      ) +
      "</div></section>";
    const examples = block(
      title(
        "Inside SetuKOR",
        t("한 문장에서 대화로", "Three phrases for your next conversation"),
        t(
          "상황을 고르면 실제 수업에서 배우는 표현을 볼 수 있습니다.",
          "Choose a situation to see three lines learners practise in the course.",
        ),
      ) +
        "<div id=sceneNav>" +
        tabs(
          scenes.map((c) => t(c[0], c[1])),
          0,
          "pickCase",
        ) +
        "</div><div class=scene id=sceneBody aria-live=polite></div>",
    );
    const method = block(
      title(
        "Learning by doing",
        t(
          "듣고, 따라 말하고, 직접 써 봅니다",
          "From listening to speaking on your own",
        ),
      ) +
        steps(
          t(
            [
              [
                "먼저 뜻을 짚어 봅니다",
                "‘오른쪽’, ‘어깨’, ‘아프다’를 하나씩 익힙니다. 예문을 들으면서 “오른쪽 어깨가 아파요”에서 세 단어를 찾아봅니다.",
              ],
              [
                "소리 내어 말해 봅니다",
                "발음 안내를 보며 예문을 따라 읽습니다. 잘 들리지 않은 부분은 다시 듣고 자기 속도로 연습할 수 있습니다.",
              ],
              [
                "힌트 없이 떠올려 봅니다",
                "예문의 뜻을 고른 다음, ‘오른쪽’과 ‘어깨’를 직접 써 봅니다. 마지막에는 문장 전체를 한국어로 적어 봅니다.",
              ],
            ],
            [
              [
                "Hear the words in context",
                "Start with 오른쪽 (right), 어깨 (shoulder) and 아프다 (to hurt). Listen for each one in the sentence “오른쪽 어깨가 아파요.”",
              ],
              [
                "Say it aloud",
                "Follow the pronunciation guide and repeat the sentence. Replay the audio as often as you need.",
              ],
              [
                "Try it from memory",
                "Check the meaning, then write the Korean words for “right” and “shoulder.” Finally, write the whole sentence without the Korean text in front of you.",
              ],
            ],
          ),
        ) +
        "<p class=editorial>" +
        t(
          "한국어와 영어 콘텐츠는 한국어교원 자격을 갖춘 김승수 교수가 감수합니다. 우르두어는 파키스탄 현지 의견을 반영해 다듬고 있으며, 지원 언어도 늘려갈 계획입니다.",
          "A qualified Korean language teacher, Professor Sonny Kim SeungSu reviews the Korean and English material. Feedback from Pakistan informs updates to the Urdu content. We plan to add more languages.",
        ) +
        "</p>",
      "soft",
    );
    const uses = block(
      "<div id=pilotInfo>" +
        title(
          "For institutions",
          t(
            "오리엔테이션이 끝난 뒤에도, 상담실을 나선 뒤에도",
            "Korean your students and residents can use today",
          ),
        ) +
        "<div class=skuses>" +
        [
          [
            t("대학 국제처", "University international offices"),
            t(
              "신입 유학생에게 휴대전화 개통에 필요한 서류를 안내할 때, 매장에서 쓸 표현도 함께 알려주세요. 학생은 방문 전에 “개통할 때 어떤 서류가 필요한가요?”를 직접 연습할 수 있습니다.",
              "Pair your orientation checklist with a lesson on setting up phone service. Before visiting a shop, students can practise asking which documents to bring.",
            ),
            "university",
          ],
          [
            t("외국인지원센터", "Migrant support centers"),
            t(
              "병원 예약을 도운 뒤에는 진료실에서 쓸 표현을 안내해 보세요. 상담을 마친 주민이 집에서도 아픈 곳과 증상이 시작된 때를 말하는 연습을 이어갈 수 있습니다.",
              "After helping someone book a clinic visit, show them the lesson on describing pain. They can practise saying where it hurts and when it started before their appointment.",
            ),
            "center",
          ],
        ]
          .map(
            ([name, body, key]) =>
              "<article><h3>" +
              name +
              "</h3><p>" +
              body +
              '</p><a class=text href="' +
              safeUrl(data[key]) +
              '">' +
              t(name + "용 소개서 보기", "View the brochure in Korean") +
              " (PDF) ↗</a></article>",
          )
          .join("") +
        "</div></div>",
    );
    const trial = block(
      title(
        "SetuKOR pilot",
        t(
          "기관 이름과 로고를 넣고 4주간 체험해 보세요",
          "Try SetuKOR with your institution’s branding",
        ),
        t(
          "기관당 최대 30명이 한글 과정 30강을 배우고, 담당자는 반 관리와 보고서까지 무료로 이용합니다. 희망 일정과 참여 인원을 알려주시면 코리아드림패스가 기관 로고와 색상을 적용하고 계정 발급과 이용 안내를 맡습니다.",
          "Up to 30 people can try the 30-lesson Hangul course at no charge, with class tools and reports included. Tell us your dates and group size. We’ll add your logo and colors, issue accounts and help learners get started.",
        ),
      ) +
        "<p>" +
        t(
          "국내외 교육기관과 함께 수업을 설계하고, 직접 만든 플랫폼으로 학습을 지원합니다.",
          "We design courses with educators in Korea and abroad, then deliver them on our own learning platforms.",
        ) +
        "</p>" +
        actions(
          pilot(),
          btn(
            "#institutions",
            t(
              "기관별 화면과 절차 보기",
              "Preview branding and see how it works",
            ),
            true,
          ),
        ),
      "dark",
    );
    return hero + examples + method + uses + trial;
  }
  function institutions() {
    return (
      intro(
        "For institutions",
        t(
          "우리 기관의 이름으로 시작하는 한국어 수업",
          "Offer Korean classes under your own name",
        ),
        field(data.accepting ? "terms" : "closed"),
      ) +
      block("<div id=branding></div>") +
      block(
        title("Pilot program", t("기관과 운영팀이 맡는 일", "Who does what")) +
          steps([
            [
              t("시작 전", "Before launch"),
              t(
                "기관은 희망 일정과 인원, 교육 대상을 알려주세요. 기관명과 로고, 대표 색상을 보내주시면 운영팀이 학습 화면에 적용합니다.",
                "Share the dates, group size and target audience. We prepare a learning space with your name, logo and colors.",
              ),
            ],
            [
              t("4주간 운영", "Four weeks of learning"),
              t(
                "운영팀이 계정을 발급하고 이용 방법을 안내합니다. 기관은 참여자에게 접속 방법을 전달하고, 이용 중 문의사항은 운영팀에 알려주세요.",
                "We issue accounts and provide instructions. Your institution shares access details with participants and passes on support requests.",
              ),
            ],
            [
              t("종료 후", "After the pilot"),
              t(
                "운영팀이 참여 현황과 학습 통계를 정리한 결과보고서를 제공합니다. 기관은 자료를 검토한 뒤 정식 도입 여부를 결정합니다.",
                "We provide a report on participation and learning activity. Your institution can then decide whether to continue.",
              ),
            ],
          ]) +
          actions(
            pilot(),
            btn(learn(), t("수업 먼저 보기", "Preview a lesson"), true),
          ),
        "soft",
      ) +
      block(
        title("FAQ", t("도입 전 자주 묻는 질문", "Before you apply")) +
          faq([
            [
              t(
                "기관 이름과 색상을 적용하면 추가 비용이 있나요?",
                "Is there a branding fee?",
              ),
              t(
                "기관명, 로고, 색상 적용에 따른 별도 구축비와 유지비는 없습니다. 유료 운영 시 이용료에 포함됩니다.",
                "There is no separate setup or maintenance fee for your name, logo and colors. Branding is included in the service fee.",
              ),
            ],
            [
              t(
                "참여자가 바뀌면 계정을 어떻게 하나요?",
                "Can we reassign accounts?",
              ),
              t(
                "구매한 수량 안에서 단체 계정을 발급하고 이용권을 배정할 수 있습니다. 미사용 계정은 교체하거나 양도할 수 있습니다.",
                "You can issue and allocate accounts up to the purchased quantity. Unused accounts may be reassigned.",
              ),
            ],
            [
              t(
                "결과보고서에는 어떤 정보가 들어가나요?",
                "What does the report include?",
              ),
              t(
                "기관별 참여 현황과 학습 통계를 제공합니다. 개인별 정보가 필요하다면 수집 항목과 제공 범위를 운영 전에 협의해 주세요.",
                "Reports cover participation and group learning activity. Please discuss any individual data requirements and sharing arrangements before the pilot.",
              ),
            ],
            [
              t(
                "계약과 정산에 필요한 서류를 받을 수 있나요?",
                "Can you provide procurement documents?",
              ),
              t(
                "견적서, 계약서, 세금계산서를 제공합니다. 희망 인원과 이용 기간을 기관 문의 이메일로 보내주세요.",
                "We provide quotations, contracts and tax invoices. Email us your estimated group size and duration.",
              ),
            ],
          ]) +
          actions(pilot(), btn("mailto:" + mail, mail, true)),
      )
    );
  }
  function branding(n) {
    state.org = org = n;
    let label = t(
      ["대학 국제처", "외국인지원센터"],
      ["University", "Support center"],
    );
    $("branding").innerHTML = grid(
      title(
        "SetuKOR",
        t("기관에 맞는 화면을 확인하세요", "Preview a branded learning space"),
      ) +
        tabs(label, n, "branding") +
        "<h3>" +
        t(
          ["유학생 오리엔테이션", "지역 생활 상담과 연계"],
          ["International student orientation", "Community support"],
        )[n] +
        "</h3><p>" +
        t(
          [
            "신입 유학생에게 휴대전화 개통 수업을 안내해 보세요. 매장을 방문하기 전에 필요한 서류를 어떻게 묻는지 연습할 수 있습니다.",
            "병원 방문을 앞둔 주민에게 접수와 증상 설명 수업을 안내하세요. 상담이 끝난 뒤에도 휴대전화로 다시 들을 수 있습니다.",
          ],
          [
            "Share a lesson on setting up mobile service. New students can practise asking about required documents before they visit a store.",
            "Share a clinic lesson before a medical appointment. Residents can practise explaining symptoms again on their phones after a consultation.",
          ],
        )[n] +
        "</p>" +
        actions(
          btn(
            safeUrl(data[n ? "center" : "university"]),
            t(label[n] + "용 소개서 PDF", "Brochure in Korean · PDF"),
          ),
          btn(learn(), t("언어 선택 후 체험", "Choose a language"), true),
        ),
      '<figure class="sample ' +
        (n ? "green" : "") +
        '"><img class=phone alt="' +
        label[n] +
        '" src="' +
        pics[n ? "center" : "uni"] +
        '"><small>' +
        t(
          "맞춤 화면 예시 · 가상 기관",
          "Illustrative branding · fictional institution",
        ) +
        "</small></figure>",
    );
  }
  function models() {
    return t(
      [
        [
          "한국 대학 교육 연계",
          "해외 청년이 한국 대학 수업에 참여할 수 있도록 돕습니다.",
          "현지 기관이 추천한 학생에게 모집 중인 과정의 지원 자격과 제출 서류를 안내합니다. 선발된 학생에게는 온라인 수업 참여 방법을 설명합니다.",
          "과정 개설과 선발, 수업은 해당 대학의 일정과 기준을 따릅니다.",
          "참여 국가와 학생 수, 관심 분야를 알려주세요.",
          [
            "과정·장학 정보 안내",
            "추천과 지원 절차 안내",
            "온라인 수업 참여 안내",
          ],
        ],
        [
          "생활 한국어 교육",
          "참여자가 당장 쓸 한국어부터 골라 드립니다.",
          "유학생 오리엔테이션에는 휴대전화 개통과 집 구하기를, 외국인 근로자 교육에는 근로계약과 급여 확인을 권합니다. 영어와 우르두어로 뜻을 확인하며 듣고 말하고 쓰는 연습을 할 수 있습니다.",
          "새로운 직무나 언어에 맞춘 콘텐츠 제작은 별도로 협의합니다.",
          "누가 어떤 상황에서 한국어를 써야 하나요?",
          [
            "기존 수업 중 과정 추천",
            "상황별 예문과 발음 안내",
            "말하기와 쓰기 연습",
          ],
        ],
        [
          "기관 맞춤형 플랫폼",
          "기관 이름과 로고가 보이는 학습 화면을 준비합니다.",
          "SetuKOR에 기관명과 로고, 대표 색상을 적용합니다. 신청한 인원에 맞춰 계정을 발급하고 이용권을 배정합니다. 아직 사용하지 않은 계정은 다른 참여자에게 넘길 수 있습니다.",
          "기관 브랜딩 구축비와 유지비는 이용료에 포함됩니다. 별도 기능 개발은 범위와 비용을 협의합니다.",
          "기관 유형과 이용 인원, 희망 시작일을 적어주세요.",
          ["기관명·로고·색상 적용", "단체 계정 발급", "미사용 계정 재배정"],
        ],
        [
          "시범 운영과 결과 보고",
          "첫 로그인부터 결과보고서까지 지원합니다.",
          "참여자에게 접속과 학습 방법을 안내하고 이용 문의를 받습니다. 운영이 끝나면 기관 담당자가 검토할 수 있도록 참여 현황과 학습 통계를 보고서로 정리합니다.",
          "무료 시범 운영은 4주간 최대 30명, 한글 과정 30강이며 반 관리와 보고서를 포함합니다. TOPIK 등 다른 과정은 유료이며 별도로 신청합니다.",
          "운영 기간과 대상, 보고서에 필요한 항목을 알려주세요.",
          ["이용 방법 안내", "학습·접속 문의 대응", "기관별 결과보고서"],
        ],
      ],
      [
        [
          "University programs",
          "Help students abroad enrol in Korean university courses.",
          "We guide students nominated by local institutions through eligibility, paperwork and applications when enrolment opens. Once admitted, students receive instructions for joining their online classes.",
          "Each university sets its timetable, selects students and teaches its courses.",
          "Where are your students based? How many are interested, and in which subjects?",
          [
            "Course and scholarship information",
            "Nomination and application guidance",
            "Online class onboarding",
          ],
        ],
        [
          "Practical Korean",
          "Choose Korean lessons that fit your learners’ next steps.",
          "For incoming students, we can suggest lessons on phone plans and housing. For new employees, we can focus on contracts and payslips. Learners listen, speak and write with explanations in English and Urdu.",
          "We can discuss new languages or occupation-specific material separately.",
          "Who are your learners and when do they need Korean?",
          [
            "Course recommendations",
            "Dialogues and pronunciation guides",
            "Speaking and writing practice",
          ],
        ],
        [
          "Branded platform",
          "Give learners a familiar place to start.",
          "We add your name, logo and colors to SetuKOR, issue group accounts and assign access. If someone withdraws before using an account, you can reassign it.",
          "Brand setup and maintenance are included in the service fee. Custom features require a separate scope and estimate.",
          "Tell us your institution type, expected group size and preferred start date.",
          [
            "Your name, logo and colors",
            "Group accounts",
            "Reassignment of unused accounts",
          ],
        ],
        [
          "Pilot and reporting",
          "Get support from the first login to the final report.",
          "We show participants how to sign in and start a lesson, answer questions and prepare an end-of-pilot report with participation and learning activity for your team.",
          "Up to 30 people can try the 30-lesson Hangul course free for four weeks, with class tools and reports included. TOPIK and other courses are paid and require a separate application.",
          "When would you like to start? Who will participate and what do you need to report?",
          [
            "Learner onboarding",
            "Help with access and lessons",
            "A report for your institution",
          ],
        ],
      ],
    );
  }
  function partnersPage() {
    return (
      intro(
        "Partnerships",
        t(
          "교육기관과 기업에 제공하는 서비스",
          "How we support your institution",
        ),
        t(
          "한국 대학 수업에 참여할 학생을 돕거나, 기관 이름으로 한국어 수업을 운영할 수 있습니다. 필요한 지원을 선택해 보세요.",
          "Help students apply to Korean universities or run a Korean course under your own name. Choose an area to see what we provide.",
        ),
      ) +
      block("<div class=list id=models></div>") +
      block(
        title(
          "Custom projects",
          t("새로운 교육과정을 구상하고 계신가요?", "Planning a new course?"),
          t(
            "기존 수업으로 다루기 어려운 주제나 현지 언어가 있다면 알려주세요. 대상과 일정에 맞춰 어떤 자료를 활용할 수 있을지, 새로 제작할 부분은 무엇인지 함께 검토합니다.",
            "If you need a different language or subject, tell us what learners need to do. We’ll review what we can adapt and what would need to be developed.",
          ),
        ) + actions(btn("mailto:" + mail, mail)),
        "soft",
      )
    );
  }
  function model(n) {
    state.part = part = n;
    let m = models(),
      x = m[n];
    $("models").innerHTML =
      "<div>" +
      tag("Our services") +
      m
        .map(
          ([name], i) =>
            '<button aria-pressed="' +
            (i === n) +
            '" data-action="model(' +
            i +
            ')">' +
            name +
            "</button>",
        )
        .join("") +
      '</div><article class=panel aria-live=polite><img class=featureart alt="" src="' +
      artwork[[0, 1, 2, 2][n]] +
      '"><h3>' +
      x[1] +
      "</h3><p>" +
      x[2] +
      "</p><ul>" +
      x[5].map((v) => "<li>" + v + "</li>").join("") +
      "</ul><p class=scope>" +
      x[3] +
      "</p>" +
      actions(
        proposal(),
        btn(
          ["#solutions", "#setukor", "#institutions", ext("/setukor/pilot")][n],
          t(
            ["사업 소개", "수업 예시", "맞춤 화면 예시", "시범 운영 신청"],
            [
              "Program overview",
              "Sample lessons",
              "Branding examples",
              "Apply for a pilot",
            ],
          )[n],
          true,
        ),
      ) +
      "</article>";
  }
  function about() {
    return (
      intro(
        "About us",
        t("주식회사 코리아드림패스", "Korea Dream Path"),
        t(
          "코리아드림패스는 한국의 교육 기회를 해외 청년에게 넓히고 한국에 거주하는 외국인의 일상과 학습을 지원하는 국제교육 기업입니다. 교육기관 간 협력부터 수업 설계, 디지털 학습 환경 구축과 운영까지 맡습니다.",
          "Korea Dream Path expands access to Korean education for young people abroad and supports international residents in Korea. We coordinate institutional partnerships, design courses and operate digital learning platforms.",
        ),
      ) +
      block(
        '<div class="story"><div>' +
          title("Our purpose", t("왜 이 일을 하나요?", "Why we do this")) +
          "</div><div><h3>" +
          t(
            "한국에 오기 전에도 한국 대학에서 배울 수 있도록",
            "Access to Korean higher education from abroad",
          ) +
          "</h3><p>" +
          t(
            "해외에서 한국 대학 수업을 찾는 청년에게는 어디에 지원하고 어떤 준비를 해야 하는지 파악하는 일부터 어렵습니다. 현지 교육기관이 학습자를 추천하면 한국 대학의 온라인 수업까지 이어지도록 지원 절차와 참여 방법을 안내합니다.",
            "Finding a course is only the first step. We work with local institutions to help nominated learners understand how to apply and take online courses at Korean universities.",
          ) +
          "</p><h3>" +
          t(
            "한국에서 필요한 말을 스스로 할 수 있도록",
            "The words to navigate everyday life in Korea",
          ) +
          "</h3><p>" +
          t(
            "병원에서 증상을 설명하거나 은행에서 필요한 서류를 묻는 일은 한국어를 배우는 동안에도 매일 생깁니다. 그래서 실제 대화가 필요한 순간을 수업의 출발점으로 삼고, 학습자가 익숙한 언어로 뜻을 확인하며 연습할 수 있게 합니다.",
            "People need to explain symptoms or ask about paperwork even when they are just starting to learn Korean. We build lessons around these moments and provide explanations in languages learners understand.",
          ) +
          "</p></div></div>",
      ) +
      block(
        title(
          "How we work",
          t("기관과 함께 일하는 방식", "How we work with institutions"),
        ) +
          steps([
            [
              t("대상과 목표를 정합니다", "Define the learning goal"),
              t(
                "누가 어떤 상황에서 교육을 필요로 하는지 기관과 함께 확인합니다. 대학 수업 참여가 목표라면 지원 요건부터, 생활 적응이 목표라면 가장 자주 필요한 대화부터 살펴봅니다.",
                "We identify the learners and the practical goal, from meeting university application requirements to handling a conversation at a clinic.",
              ),
            ],
            [
              t("각자의 역할을 나눕니다", "Agree on responsibilities"),
              t(
                "현지 기관은 학습자의 언어와 교육 환경을 알려주고, 코리아드림패스는 적합한 과정과 학습 방법을 제안합니다. 대학 과정의 수업은 해당 대학이 맡습니다.",
                "Local partners explain language and learning needs. We propose suitable courses and delivery methods. University partners teach their own courses.",
              ),
            ],
            [
              t("참여와 운영을 지원합니다", "Support delivery"),
              t(
                "사업에 따라 추천·지원 절차를 안내하거나 단체 계정과 이용 안내를 제공합니다. 기관 담당자와 참여 현황을 살피고 다음 운영에 필요한 사항을 논의합니다.",
                "Depending on the program, we guide nominations and applications or provide group accounts and onboarding. We review participation and next steps with the institution.",
              ),
            ],
          ]) +
          actions(
            btn("#solutions", t("운영 서비스 보기", "Our services"), true),
          ),
        "soft",
      ) +
      block(tag("Our team") + people(true), "teamblock full") +
      block(
        title(
          "Contact",
          t("어떤 협력을 찾고 계세요?", "How can we work together?"),
        ) +
          actions(
            btn("#institutions", inst()),
            btn("#partners", partners(), true),
          ),
        "soft",
      )
    );
  }
  function render() {
    let r = route();
    if (r === "setukor-en") r = "setukor";
    product = r === "setukor" ? 0 : 1;
    if (r === "setukor") r = "solutions";
    $("bodyarea").innerHTML = (
      {
        about,
        solutions,
        institutions,
        partners: partnersPage,
        contact: () =>
          intro(
            "Contact",
            t("문의하실 내용을 선택하세요", "Choose your inquiry"),
            mail,
          ) +
          block(
            "<div class=grid><div>" +
              title(
                "SetuKOR",
                t("기관 도입 상담", "Institutional pilot"),
                field(data.accepting ? "terms" : "closed"),
              ) +
              actions(pilot()) +
              "</div><div>" +
              title(
                "Partnerships",
                t("사업 협력 문의", "Partnership inquiries"),
                t(
                  "초안을 작성한 뒤 이메일로 보낼 수 있습니다.",
                  "Prepare a draft and send it through your email app.",
                ),
              ) +
              actions(proposal()) +
              "</div></div>",
          ),
        home,
      }[r] || home
    )();
    if (r === "solutions" && product) {
      let h = root.querySelector("#solutions h2"),
        x = document.createElement("h1");
      x.textContent = h.textContent;
      h.replaceWith(x);
    }
    if ($("product")) productView(product);
    if ($("branding")) branding(org);
    if ($("models")) model(part);
    mountFlight();
    engage();
    cinema();
    gallery();
  }
  function draft() {
    let m = models();
    $("dlg").innerHTML =
      "<div class=row><h3 id=dt>" +
      t("협력 문의 작성", "Partnership inquiry") +
      '</h3><button class=close aria-label="' +
      t("닫기", "Close") +
      '" data-action="$(\'dlg\').close()">×</button></div><p>' +
      t(
        "작성한 내용을 확인한 뒤 메일 앱에서 보내 주세요.",
        "Review your draft and send it in your mail app.",
      ) +
      "</p><form id=compose><label>" +
      t("협력 분야", "Area") +
      "<select id=area>" +
      m
        .map(
          ([key], i) =>
            '<option value="' +
            i +
            '" ' +
            (i === part ? "selected" : "") +
            ">" +
            key +
            "</option>",
        )
        .join("") +
      "</select></label><label>" +
      t("기관명 또는 이름", "Organization or name") +
      "<input id=who required maxlength=80></label><label>" +
      t("문의 내용", "Your question") +
      "<textarea id=ideas required maxlength=700 rows=4></textarea></label><div class=actions><button class=btn>" +
      t("초안 확인", "Review draft") +
      "</button></div></form><section id=result hidden><p>" +
      mail +
      '</p><textarea readonly rows=8 id=out aria-labelledby=dt></textarea><div class=actions><button class="btn outline" id=edit>' +
      t("수정", "Edit") +
      '</button><button class="btn outline" id=copy>' +
      t("복사", "Copy") +
      "</button><a class=btn id=send>" +
      t("메일 앱 열기", "Open mail app") +
      " ↗</a></div><p role=status id=status></p></section>";
    $("dlg").setAttribute("aria-labelledby", "dt");
    $("area").onchange = () => ($("ideas").placeholder = m[$("area").value][4]);
    $("area").onchange();
    $("compose").onsubmit = (e) => {
      e.preventDefault();
      let subject =
        "[KoreaDreamPath] " +
        m[$("area").value][0] +
        " · " +
        $("who").value.trim();
      $("out").value = subject + "\n\n" + $("ideas").value.trim();
      $("send").href =
        "mailto:" +
        mail +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent($("out").value);
      $("compose").hidden = true;
      $("result").hidden = false;
      $("out").focus();
    };
    $("edit").onclick = () => {
      $("result").hidden = true;
      $("compose").hidden = false;
      $("ideas").focus();
    };
    $("copy").onclick = async () => {
      try {
        await navigator.clipboard.writeText($("out").value);
        $("status").textContent = t("복사했습니다.", "Copied.");
      } catch {
        $("out").select();
        $("status").textContent = t(
          "선택된 내용을 복사해 주세요.",
          "Copy the selected text.",
        );
      }
    };
    $("dlg").showModal();
  }
  let drawFlight = () => {},
    frame = 0,
    flightSize,
    observer;
  const mobileFlight = matchMedia("(max-width: 760px)");
  const reduceFlight = matchMedia("(prefers-reduced-motion: reduce)");
  function mountFlight() {
    cancelAnimationFrame(frame);
    frame = 0;
    flightSize?.disconnect();
    observer?.disconnect();
    const run = root.querySelector(".runway");
    const intro = root.querySelector(".intro .wrap");
    if (intro) {
      const kind = section;
      const icons = {
        about:
          '<circle cx="0" cy="0" r="31"/><ellipse rx="13" ry="31"/><path d="M-31 0H31M-26-16H26M-26 16H26"/>',
        institutions:
          '<path d="M-33-10 0-31 33-10Z M-30 24H30M-34 31H34M-23-4V18M-8-4V18M8-4V18M23-4V18"/>',
        partners:
          '<g transform="rotate(-32)"><rect x="-36" y="-14" width="43" height="28" rx="14"/><rect x="-7" y="-14" width="43" height="28" rx="14"/><path d="M-16 0H16"/></g>',
        contact:
          '<rect x="-32" y="-22" width="64" height="44" rx="5"/><path d="M-31-20 0 3 31-20"/>',
      };
      const fig = document.createElement("div");
      fig.className = "routeArt";
      fig.setAttribute("aria-hidden", "true");
      fig.innerHTML =
        '<svg viewBox="0 0 360 165"><path d="M4 127C94 122 84 7 180 46S296 156 359 45" stroke="#b0c3ff" fill="none" stroke-width="2" stroke-dasharray="5 7"/><path class="routeLine" d="M4 127C94 122 84 7 180 46S296 156 359 45" fill="none" pathLength="1" stroke="#4766cf" stroke-width="3"/><circle cx="26" cy="122" r="7" fill="#344eac"/><circle cx="335" cy="79" r="7" fill="#ff9850"/><g transform="translate(182 78)"><g class="symbol"><circle r="63" fill="#dce7ff"/><circle r="51" fill="#2d419d"/><g fill="none" stroke="white" stroke-width="3" stroke-linejoin="round">' +
        (icons[kind] || icons.contact) +
        '</g></g></g><g class="routeJet"><g class="symbol"><path fill="#2843ad" stroke="#fff" stroke-width="1.4" d="M-17-13 22 0-17 13-10 0Z"/><path fill="#92b8ff" d="M-10 0 22 0-17 13Z"/></g></g></svg>';
      intro.append(fig);
      flyRoute();
    }
    if (!reduceFlight.matches) {
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
              target.classList.add("arrived");
              observer.unobserve(target);
            }
          }),
        { threshold: 0.04 },
      );
      root
        .querySelectorAll(
          ".block .grid>div,.person,.triptych>a,.showitem,.paths>a,.field figure,.skTop .grid>div,.sk .block h2,.story>div,.reach .wrap",
        )
        .forEach((e, i) => {
          e.style.setProperty("--pause", (i % 3) * 65 + "ms");
          e.classList.add("enter");
          observer.observe(e);
        });
    }
    if (!run) {
      drawFlight = () => {};
      return;
    }
    const hero = run.firstElementChild,
      jet = run.querySelector("#jet"),
      trail = run.querySelector("#arc"),
      cue = run.querySelector(".cue");
    const nav = document.querySelector("nav.nav");
    let start = 0,
      span = 1,
      t = 0,
      target = 0,
      last = 0;
    const faces = [...jet.querySelectorAll("polygon")];
    const desktopFaces = faces.map((face) => face.getAttribute("points"));
    let mobileShape = false, landscape = false, fit = 1;
    function bankPlane(progress) {
      // Project a folded sheet around its longitudinal axis. The back
      // of the keel straddles the trail, and every face shares the nose.
      const roll = (36 + 16 * Math.sin(Math.PI * progress)) * Math.PI / 180;
      const c = Math.cos(roll), s = Math.sin(roll);
      const point = (across, down) =>
        0.52 * (across * c - down * s) + "," + (across * s + down * c);
      const edge = [point(-236, -58), point(0, -58), point(0, 58),
        point(46, -58), point(282, -58)];
      faces.forEach((face, i) =>
        face.setAttribute("points", "668,0 " + edge[i] + " " + edge[i + 1]));
    }
    function paint() {
      const phone = mobileFlight.matches,
        x0 = landscape ? 1220 : phone ? 1030 : 1100,
        travel = landscape ? 820 : 1010,
        lead = landscape ? 190 : 500,
        y0 = phone ? 450 - 58 * fit : 439,
        rise = phone ? 268 * fit : 170,
        bend = phone ? 148 * fit : 235;
      const x = x0 + travel * t,
        y = y0 - rise * t - bend * t * t;
      const angle = (phone ? 0 : 12) - (Math.atan((rise + 2 * bend * t) / travel) * 180) / Math.PI;
      const scale = (phone ? 0.86 * fit : 1.02) * (1 - 0.49 * t);
      if (phone) bankPlane(t);
      else if (mobileShape)
        faces.forEach((face, i) => face.setAttribute("points", desktopFaces[i]));
      mobileShape = phone;
      jet.setAttribute(
        "transform",
        "translate(" +
          x +
          " " +
          y +
          ") rotate(" +
          angle +
          ") scale(" +
          scale +
          ")",
      );
      trail.setAttribute(
        "d",
        "M " +
          (x0 - lead) +
          " " +
          (y0 + (phone ? 88 * fit * lead / 500 : 88)) +
          " Q " +
          (x0 - lead * 0.46) +
          " " +
          (y0 + (phone ? lead * 0.46 * rise / travel : 39)) +
          " " +
          x0 +
          " " +
          y0 +
          " Q " +
          (x0 + travel * t / 2) +
          " " +
          (y0 - (rise / 2) * t) +
          " " +
          x +
          " " +
          y,
      );
      trail.style.opacity = 0.8 * Math.min(1, (1 - t) * 6);
      cue.style.opacity = Math.max(0, 1 - t * 8);
    }
    function tick(now) {
      let dt = Math.min(64, now - last);
      last = now;
      t += (target - t) * (1 - Math.exp(-dt / 95));
      if (Math.abs(target - t) < 0.0003) t = target;
      paint();
      frame = t !== target ? requestAnimationFrame(tick) : 0;
    }
    drawFlight = (resize = false) => {
      const phone = mobileFlight.matches;
      if (resize) {
        start = 0;
        landscape = phone && innerWidth >= innerHeight;
        if (phone) {
          const header = nav?.offsetHeight ?? 0;
          run.parentElement.style.setProperty("--nav-height", header + "px");
          // When enlarged text needs more than a screen, reveal the
          // skyline first. Only count the distance the hero stays pinned.
          const excess = Math.max(0, hero.offsetHeight + header - innerHeight);
          run.style.setProperty("--excess", excess + "px");
          start = run.getBoundingClientRect().top + scrollY - header + excess;
          // Reserve the button clearance once per layout, in SVG units.
          const air = jet.ownerSVGElement.getBoundingClientRect();
          const buttonBottom = hero.querySelector(".actions").getBoundingClientRect().bottom;
          const room = air.top + air.height * 450 / 820 - buttonBottom - 14;
          // In landscape, the copy occupies the left side instead.
          fit = landscape ? 0.85 : Math.max(0.35, Math.min(1, room / (air.width * 500 / 1920)));
        }
        const overlap = phone ? -parseFloat(getComputedStyle(run).marginBottom) : 0;
        span = Math.max(1, run.offsetHeight - hero.offsetHeight - overlap);
      }
      target = reduceFlight.matches
        ? 0
        : Math.min(1, Math.max(0, (scrollY - start) / span));
      if (phone && !resize && t === target) return;
      if (phone || resize || reduceFlight.matches || scrollY > span + 120) {
        cancelAnimationFrame(frame);
        frame = 0;
        t = target;
        paint();
      } else if (!frame && t !== target) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    // Re-measure after shadow styles and fonts settle or copy wraps.
    flightSize = new ResizeObserver(() => {
      if (mobileFlight.matches) drawFlight(true);
    });
    flightSize.observe(hero);
    if (nav) flightSize.observe(nav);
    drawFlight(true);
  }
  listen("scroll", () => drawFlight(), { passive: true });
  listen("resize", () => drawFlight(true));
  // WebKit can update the breakpoint after the window resize event.
  mobileFlight.addEventListener("change", () => drawFlight(true), { signal });
  reduceFlight.addEventListener(
    "change",
    () => {
      root
        .querySelectorAll(".enter")
        .forEach((e) => e.classList.add("arrived"));
      drawFlight(true);
    },
    { signal },
  );
  function flyRoute() {
    const track = root.querySelector(".routeLine");
    if (!track || reduceFlight.matches) return;
    const extent = track.getTotalLength(),
      distance =
        extent *
        Math.min(
          0.97,
          0.14 +
            (0.83 * scrollY) /
              Math.max(1, track.closest(".intro").offsetHeight - 115),
        );
    const point = track.getPointAtLength(distance),
      next = track.getPointAtLength(distance + 1);
    const angle =
      (Math.atan2(next.y - point.y, next.x - point.x) * 180) / Math.PI;
    track.parentNode
      .querySelector(".routeJet")
      .setAttribute(
        "transform",
        "translate(" + point.x + " " + point.y + ") rotate(" + angle + ")",
      );
  }
  listen("scroll", flyRoute, { passive: true });
  let homeTrack = () => {};
  function engage() {
    const q = (s) => root.querySelector(s),
      all = (s) => Array.from(root.querySelectorAll(s));
    q("#meter")?.remove();
    q("#bio")?.remove();
    homeTrack = () => {};
    if (!q(".runway")) return;
    const button = (parent, label, fn, cls = "chip") => {
      const b = document.createElement("button");
      b.className = cls;
      b.type = "button";
      b.textContent = label;
      b.onclick = fn;
      parent.append(b);
      return b;
    };
    function scrollToPart(el) {
      el = el.closest(".chapter") || el;
      el.scrollIntoView({
        behavior: reduceFlight.matches ? "instant" : "smooth",
        block: "start",
      });
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    }
    const cue = q(".cue"),
      jump = button(
        q(".mast"),
        t("↓  회사 소개로 이동", "↓  Skip to our story"),
        () => scrollToPart(q(".field")),
        "jump",
      );
    const meter = button(mount, "↑", () => scrollToPart(q(".runway")), "meter");
    meter.id = "meter";
    meter.setAttribute("aria-label", t("맨 위로", "Back to top"));
    function toggle(parent, labels, show) {
      const tabs = document.createElement("div");
      tabs.className = "pick";
      parent.prepend(tabs);
      labels.forEach((label, i) =>
        button(tabs, label, () => {
          Array.from(tabs.children).forEach((b, j) =>
            b.setAttribute("aria-pressed", String(j === i)),
          );
          show(i);
        }),
      );
      tabs.children[org === 1 ? 1 : 0].click();
    }
    const bio = document.createElement("dialog");
    bio.id = "bio";
    bio.setAttribute("aria-labelledby", "btitle");
    mount.append(bio);
    bio.onclick = (e) => {
      if (e.target === bio) {
        const r = bio.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          bio.close();
      }
    };
    function modal(title, html, link = "", label = "") {
      bio.innerHTML =
        '<div class="row"><h2 id=btitle>' + title + "</h2></div>" + html;
      const close = button(bio.firstChild, "×", () => bio.close(), "xclose");
      close.setAttribute("aria-label", t("닫기", "Close"));
      if (link) {
        let a = document.createElement("a");
        a.className = "btn";
        a.href = link;
        a.textContent = label + " →";
        a.onclick = () => bio.close();
        bio.append(a);
      }
      bio.showModal();
    }
    const photo = q(".field figure img"),
      view = document.createElement("div");
    view.className = "photoBox";
    photo.replaceWith(view);
    view.append(photo);
    const field = q(".field>div"),
      more = field.querySelector(".more");
    field.insertBefore(
      button(
        field,
        t("두 사업 한눈에 보기 ↓", "See both programs ↓"),
        () => scrollToPart(q(".showcase")),
        "inlineDown",
      ),
      more,
    );
    q(".showcase .wrap").insertAdjacentHTML(
      "afterbegin",
      '<div class="teamhead">' +
        "<h2>" +
        t("두 가지 교육 서비스", "Our programs") +
        "</h2></div>",
    );
    const cards = all(".showitem");
    cards.forEach((a, i) => {
      const cell = document.createElement("div");
      cell.className = "productCell";
      a.replaceWith(cell);
      cell.append(a);
      const b = button(
        cell,
        "＋",
        () =>
          modal(
            i ? "SetuKOR" : "Dream Path",
            i
              ? "<p>" +
                  t(
                    "병원에서 아픈 곳을 설명할 때 쓰는 표현입니다. 학습자는 영어와 우르두어로 뜻을 확인하고 한국어 문장을 듣고 따라 말합니다.",
                    "Learners use English or Urdu to understand a phrase, then listen and repeat it in Korean.",
                  ) +
                  '</p><div class="devices"><img alt="' +
                  t("태블릿 학습 예시", "Tablet lesson") +
                  '" src="' +
                  pics["tablet" + lang] +
                  '"><img alt="' +
                  t("모바일 학습 예시", "Phone lesson") +
                  '" src="' +
                  pics[lang] +
                  '"></div>'
              : "<p>" +
                  models()[0][2] +
                  "</p><ol>" +
                  models()[0][5]
                    .map((v) => "<li>" + v + "</li>")
                    .join("") +
                  "</ol><p>" +
                  models()[0][3] +
                  "</p>",
            a.hash,
            cell.querySelector("strong").textContent.replace(" →", ""),
          ),
        "quick",
      );
      b.setAttribute(
        "aria-label",
        a.querySelector("h2").textContent + t(" 미리보기", " preview"),
      );
      b.title = b.ariaLabel;
    });
    const sample = q(".paths .sample"),
      panel = sample.closest("a"),
      partner = q(".paths a+a");
    const switcher = document.createElement("div");
    switcher.className = "demoSwitch";
    q(".paths").before(switcher);
    toggle(
      switcher,
      t(["대학 국제처", "외국인지원센터"], ["University", "Support center"]),
      (i) => {
        state.org = org = i;
        sample.innerHTML =
          '<img src="' +
          (i ? pics.center : pics.uni) +
          '" alt="' +
          t("가상 기관 화면", "Example branded screen") +
          '"><div><b>' +
          t(
            ["대학 국제처", "외국인지원센터"],
            ["University", "Support center"],
          )[i] +
          "</b><p>" +
          t(
            [
              "신입 유학생과 함께 휴대전화 개통에 필요한 말을 연습합니다.",
              "외국인 주민과 함께 병원에서 증상을 설명하는 말을 연습합니다.",
            ],
            [
              "Help new students ask about a mobile plan.",
              "Help residents explain symptoms at a clinic.",
            ],
          )[i] +
          "</p></div>";
        panel.querySelector("small:last-child").textContent = t(
          "가상 기관의 브랜드 적용 예시",
          "Branding example for a fictional institution",
        );
      },
    );
    switcher.insertAdjacentHTML(
      "afterbegin",
      "<span>" + t("기관별 예시 보기", "Preview by institution") + "</span>",
    );
    sample.setAttribute("aria-live", "polite");
    partner.onclick = () => selectOffer(0);
    all(".triptych>a").forEach((a, i) => {
      const box = document.createElement("div");
      box.className = "offerBox";
      a.replaceWith(box);
      box.append(a);
      const x = models()[i],
        desc = document.createElement("div");
      desc.className = "offerDetail";
      desc.hidden = true;
      desc.id = "offer" + i;
      desc.innerHTML =
        "<ul>" + x[5].map((z) => "<li>" + z + "</li>").join("") + "</ul>";
      const b = button(
        box,
        t("지원 내용 보기 ＋", "View support ＋"),
        () => {
          desc.hidden = !desc.hidden;
          b.setAttribute("aria-expanded", String(!desc.hidden));
          b.textContent = desc.hidden
            ? t("지원 내용 보기 ＋", "View support ＋")
            : t("접기 −", "Show less −");
        },
        "expand",
      );
      b.setAttribute("aria-controls", desc.id);
      b.setAttribute("aria-expanded", "false");
      box.append(desc);
    });
    all(".teamblock .person").forEach((el, i) => {
      const m = [...team, ...ambassadors][i],
        name = t(m[0], m[1]);
      const open = button(
        el,
        "＋",
        () =>
          modal(
            name,
            "<p><b>" + t(m[2], m[3]) + "</b></p><p>" + t(m[4], m[5]) + "</p>",
          ),
        "personOpen",
      );
      open.setAttribute("aria-label", name + t(" 소개 보기", " profile"));
    });
    const mailLink = q(".reach a[href^=mailto]");
    const copy = button(
      mailLink.parentNode,
      t("주소 복사", "Copy email"),
      async () => {
        try {
          await navigator.clipboard.writeText(mail);
          copy.textContent = t("복사 완료", "Copied");
        } catch {
          const sel = getSelection(),
            range = document.createRange();
          range.selectNodeContents(mailLink);
          sel.removeAllRanges();
          sel.addRange(range);
          copy.textContent = t(
            "선택한 주소를 복사하세요",
            "Copy selected address",
          );
        }
      },
      "copyMail",
    );
    copy.setAttribute("aria-live", "polite");
    const items = all(
      ".field>div,.showcase .teamhead,.doors>h2,.illustrated .teamhead,.teamblock .teamhead,footer .wrap",
    );
    if (observer && !reduceFlight.matches)
      items.forEach((e) => {
        e.classList.add("enter");
        observer.observe(e);
      });
    homeTrack = () => {
      meter.hidden = scrollY < innerHeight * 0.76;
      meter.style.setProperty(
        "--done",
        Math.min(
          100,
          (scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight)) *
            100,
        ) + "%",
      );
      jump.hidden = scrollY > 60;
    };
    homeTrack();
  }
  listen("scroll", () => homeTrack(), { passive: true });
  listen("resize", () => homeTrack());
  listen("hashchange", () => root.querySelector("#bio[open]")?.close());
  let resetScenes = () => {};
  function cinema() {
    resetScenes();
    const q = (s) => root.querySelector(s),
      all = (s) => [...root.querySelectorAll(s)];
    if (!q(".runway")) return;
    const main = q("main"),
      field = q(".field"),
      show = q(".showcase"),
      doors = q(".doors");
    const scenes = [];
    function scene(name, el) {
      const stage = document.createElement("div"),
        page = document.createElement("div");
      stage.className = "chapter " + name;
      page.className = "screen";
      stage.append(page);
      page.append(el);
      main.append(stage);
      scenes.push(stage);
      const mark = document.createElement("span");
      mark.className = "counter";
      mark.setAttribute("aria-hidden", "true");
      mark.style.setProperty("--leg", scenes.length - 1);
      mark.innerHTML = "0" + scenes.length + ' <i><svg viewBox="-6 -12 42 24" focusable="false">' +
        '<g stroke="#533451" stroke-width=".8" stroke-linejoin="round">' +
        '<path fill="#ffe1bf" d="M-5 -11 35 0 1 -2Z"/><path fill="#cb865e" d="M1 -2 35 0 -1 4Z"/>' +
        '<path fill="#fff8ef" d="M2 -1 35 0 8 10Z"/></g></svg></i> 08';
      page.append(mark);
      return page;
    }
    const services = q(".illustrated"),
      people = q(".teamblock"),
      end = q(".reach");
    const [dream, setu] = all(".productCell"),
      [inst, biz] = all(".paths>a"),
      demo = q(".demoSwitch");
    scene("storyScene", field);
    show.replaceChildren(dream);
    scene("dreamScene", show);
    scene("setuScene", setu);
    [dream, setu].forEach((card, i) => {
      const a = card.querySelector("a"),
        caption = document.createElement("div"),
        figure = a.querySelector("figure");
      caption.className = "narrative";
      for (const child of [...a.children])
        if (child !== figure) caption.append(child);
      a.prepend(caption);
      caption
        .querySelector("p")
        .insertAdjacentHTML(
          "afterend",
          '<div class="summary">' +
            t(
              [
                "현지 교육기관의 추천을 받아 원하는 과정에 지원하고, 선발되면 거주하는 곳에서 한국 대학의 수업에 참여합니다.",
                "영어와 우르두어로 뜻을 확인하고, 병원에서 아픈 곳을 설명하거나 은행에서 계좌를 열 때 쓸 말을 직접 연습합니다.",
              ],
              [
                "With a referral from a local institution, students can apply to join a Korean university course online from home.",
                "With guidance in English or Urdu, learners practice telling a doctor where it hurts or asking to open a bank account.",
              ],
            )[i] +
            "</div>",
        );
      const b = card.querySelector(".quick");
      b.textContent = t("미리보기 ＋", "Preview ＋");
      b.classList.add("watch");
      const action = caption.querySelector("strong"),
        dual = document.createElement("div");
      dual.className = "dual";
      const next = document.createElement("a");
      next.href = a.hash;
      next.append(action);
      dual.append(next, b);
      caption.append(dual);
      const shell = document.createElement("div");
      shell.className = a.className;
      shell.append(...a.children);
      a.replaceWith(shell);
      const photoLink = document.createElement("a");
      photoLink.href = a.hash;
      photoLink.ariaLabel = i ? "SetuKOR" : "Dream Path";
      photoLink.style.display = "contents";
      figure.replaceWith(photoLink);
      photoLink.append(figure);
    });
    const art = dream.querySelector("figure");
    art.innerHTML = decodeURIComponent(escape(atob(pics.art.split(",")[1])));
    const svg = art.firstElementChild;
    svg.setAttribute("aria-hidden", "true");
    const parts = [...svg.children];
    function group(cl, from, to) {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", cl);
      svg.insertBefore(g, parts[from]);
      parts.slice(from, to).forEach((x) => g.append(x));
    }
    group("globe", 1, 3);
    group("avion", 5, 8);
    group("speech", parts.length - 2, parts.length);
    function makeDoor(a, name) {
      const holder = document.createElement("section");
      holder.className = "pathView";
      const words = document.createElement("div");
      words.className = "narrative";
      for (const el of [...a.children].slice(0, 3)) words.append(el);
      const text = document.createElement("strong");
      text.textContent =
        name === "institutionScene"
          ? t("시범 운영 안내 →", "View pilot details →")
          : t("협력 분야 알아보기 →", "Explore partnerships →");
      words.append(text);
      const canvas = document.createElement("div");
      canvas.className = "canvas";
      canvas.append(...a.children);
      a.append(words, canvas);
      holder.append(a);
      scene(name, holder);
      return holder;
    }
    makeDoor(inst, "institutionScene").prepend(demo);
    makeDoor(biz, "partnerScene");
    doors.remove();
    scene("offerScene", services);
    scene("peopleScene", people);
    scene("endScene", end);
    for (const el of all(".chapter .enter")) {
      observer?.unobserve(el);
      el.classList.remove("enter", "arrived");
    }
    const endImg = document.createElement("div");
    endImg.className = "cityEnd";
    endImg.style.backgroundImage = getComputedStyle(q(".mast")).backgroundImage;
    end.prepend(endImg);
    const line = document.createElement("div");
    line.className = "longArc";
    line.innerHTML =
      '<svg viewBox="0 0 1200 240" aria-hidden="true"><path d="M-10 175Q260 -35 550 130 T1210 45" stroke="currentColor" fill="none" pathLength="1" stroke-width="2"/></svg>';
    for (const st of [scenes[4], scenes[6], scenes[7]])
      st.firstChild.prepend(line.cloneNode(true));
    let raf = 0;
    const header = document.querySelector("nav.nav");
    const holds = new Map();
    function frame() {
      raf = 0;
      const h = innerHeight;
      const phone = mobileFlight.matches;
      const top = phone ? (header?.offsetHeight ?? 0) : 0;
      for (const st of scenes) {
        const r = st.getBoundingClientRect();
        if (r.bottom < -100 || r.top > h + 100) continue;
        if (phone) {
          // Start the reveal as each scene enters. Finish while pinned,
          // or during natural reading for content taller than the viewport.
          const entry = (h - top) * 0.55;
          const hold = st.classList.contains("tall")
            ? Math.min(entry, Math.max(0, r.height - (h - top)))
            : (holds.get(st) ?? 0);
          const progress = reduceFlight.matches ? 1
            : Math.min(1, Math.max(0, (top + entry - r.top) / Math.max(1, entry + hold)));
          st.style.setProperty("--p", progress.toFixed(4));
          st.style.setProperty("--k", (1 - progress).toFixed(4));
          continue;
        }
        const p = reduceFlight.matches
          ? 1
          : Math.max(
              0,
              Math.min(
                1,
                (h * 0.85 - r.top) / (h * 0.85 + Math.max(0, r.height - h)),
              ),
            );
        const eased = reduceFlight.matches
          ? 1
          : st.classList.contains("tall")
            ? p
            : Math.min(
                1,
                Math.max(
                  0,
                  (h * 0.34 - r.top) / (h * 0.34 + Math.max(0, r.height - h)),
                ),
              );
        st.style.setProperty("--p", eased.toFixed(4));
        st.style.setProperty("--k", (1 - eased).toFixed(4));
      }
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function measureScenes() {
      const phone = mobileFlight.matches;
      const available = innerHeight - (phone ? (header?.offsetHeight ?? 0) : 0);
      for (const scene of scenes)
        scene.classList.toggle("tall", scene.firstChild.offsetHeight > available + 2);
      if (phone) {
        for (const scene of scenes) {
          const margin = parseFloat(getComputedStyle(scene).marginBottom);
          holds.set(scene, scene.offsetHeight - scene.firstChild.offsetHeight + margin);
        }
      }
      schedule();
    }
    // Expanding a service can unpin the chapter. Resolve its layout before
    // bringing the details and their toggle back into the reading area.
    services.addEventListener("click", (event) => {
      const toggle = event.target.closest(".expand");
      if (!mobileFlight.matches || !toggle) return;
      measureScenes();
      toggle.closest(".offerBox").scrollIntoView({
        block: "nearest",
        behavior: "instant",
      });
    }, { signal });
    const watcher = new ResizeObserver(measureScenes);
    scenes.forEach((s) => watcher.observe(s.firstChild));
    listen("scroll", schedule, { passive: true });
    listen("resize", measureScenes);
    reduceFlight.addEventListener("change", measureScenes);
    resetScenes = () => {
      watcher.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", measureScenes);
      reduceFlight.removeEventListener("change", measureScenes);
    };
    frame();
  }

  const lessonPics = {
    ko: [
      [
        "/assets/company/story/lesson-b9e5789b9a2d.png",
        "/assets/company/story/lesson-398c4e851f2e.png",
      ],
      [
        "/assets/company/story/lesson-9b99e52f8934.png",
        "/assets/company/story/lesson-f3766aa08e80.png",
      ],
      [
        "/assets/company/story/lesson-00c9a06e0ca8.png",
        "/assets/company/story/lesson-c5fe13f08a6f.png",
      ],
      [
        "/assets/company/story/lesson-a7a698027ad6.png",
        "/assets/company/story/lesson-23b7b5d35c1d.png",
      ],
    ],
    en: [
      [
        "/assets/company/story/lesson-f03b2e2925ea.png",
        "/assets/company/story/lesson-bdb30b30bc3f.png",
      ],
      [
        "/assets/company/story/lesson-ca714a36ebf9.png",
        "/assets/company/story/lesson-1ba7a27b11b2.png",
      ],
      [
        "/assets/company/story/lesson-00c9a06e0ca8.png",
        "/assets/company/story/lesson-1d780fe8734f.png",
      ],
      [
        "/assets/company/story/lesson-1faa5b637dce.png",
        "/assets/company/story/lesson-125d39a7acbb.png",
      ],
    ],
  };
  let removeGallery = () => {};
  function gallery() {
    removeGallery();
    const fig = root.querySelector(".setuScene figure");
    if (!fig) return;
    const labels = t(
      ["병원 진료", "휴대전화", "집 구하기", "근로계약"],
      ["Clinic", "Phone plans", "Housing", "Work"],
    );
    const phrases = [
      "오른쪽 어깨가 아파요.",
      "요금제를 비교해 주세요.",
      "관리비에 어떤 항목이 포함되나요?",
      "계약서 내용을 설명해 주세요.",
    ];
    const imgs = fig.querySelectorAll("img"),
      tray = document.createElement("div"),
      play = document.createElement("button"),
      bio = root.querySelector("#bio");
    const section = fig.closest(".setuScene");
    tray.className = "lessonTray";
    tray.setAttribute("role", "group");
    tray.ariaLabel = t("수업 화면 선택", "Choose lesson screens");
    fig.closest("a").after(tray);
    let index = 0,
      visible = false,
      playing = state.playing ?? !reduceFlight.matches,
      timer = 0;
    function plan() {
      clearTimeout(timer);
      if (visible && playing && !document.hidden && !bio.open)
        timer = setTimeout(() => select((index + 1) % 4), 5200);
      state.playing = playing;
      play.textContent = playing ? "Ⅱ" : "▶";
      play.ariaLabel = play.title = playing
        ? t("자동 전환 멈춤", "Pause slideshow")
        : t("자동 전환 시작", "Start slideshow");
    }
    const tabs = labels.map((x, i) => {
      const b = document.createElement("button");
      b.textContent = x;
      b.onclick = () => {
        playing = false;
        select(i);
      };
      tray.append(b);
      return b;
    });
    tray.append(play);
    play.onclick = () => {
      playing = !playing;
      plan();
    };
    function select(i) {
      index = i;
      state.index = i;
      tabs.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
      imgs.forEach((img, j) => {
        img.src =
          companyUrl(data["example" + lang + i + j]) || lessonPics[lang][i][j];
        img.alt =
          labels[i] +
          " · " +
          (j ? t("휴대폰", "Phone") : t("태블릿", "Tablet")) +
          " · " +
          phrases[i];
        if (!reduceFlight.matches && visible)
          img.animate([{ opacity: 0.36 }, { opacity: 1 }], { duration: 360 });
      });
      plan();
    }
    const peek = section.querySelector(".watch");
    peek.onclick = () => {
      bio.innerHTML =
        '<div class="row"><h2 id=btitle>SetuKOR · ' +
        labels[index] +
        "</h2><button class=xclose>×</button></div><p lang=ko>“" +
        phrases[index] +
        '”</p><div class="devices">' +
        [...imgs]
          .map((im) => '<img alt="' + im.alt + '" src="' + im.src + '">')
          .join("") +
        '</div><a class=btn href="#setukor">' +
        t("수업 자세히 보기", "Explore SetuKOR") +
        " →</a>";
      const x = bio.querySelector("button");
      x.ariaLabel = t("닫기", "Close");
      x.onclick = () => bio.close();
      bio.querySelector("a").onclick = () => bio.close();
      bio.showModal();
      plan();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.intersectionRatio >= 0.56;
        plan();
      },
      { threshold: [0, 0.56] },
    );
    const motion = () => {
      playing = !reduceFlight.matches;
      plan();
    };
    io.observe(fig);
    bio.addEventListener("close", plan);
    document.addEventListener("visibilitychange", plan, { signal });
    reduceFlight.addEventListener("change", motion);
    select(state.index || 0);
    removeGallery = () => {
      io.disconnect();
      clearTimeout(timer);
      bio.removeEventListener("close", plan);
      document.removeEventListener("visibilitychange", plan);
      reduceFlight.removeEventListener("change", motion);
    };
  }

  const offerArt = [
    "/assets/company/story/icon-663299baf.svg",
    "/assets/company/story/icon-d183a7c65.svg",
    "/assets/company/story/icon-eea636a14.svg",
  ];
  render();
  if (data.accepting === false) {
    root
      .querySelectorAll('a[href*="/setukor/pilot"]')
      .forEach((a) => a.replaceWith(document.createTextNode(copy.closed)));
  }
  return () => {
    controller.abort();
    flightSize?.disconnect();
    observer?.disconnect();
    cancelAnimationFrame(frame);
    resetScenes();
    removeGallery();
    root.querySelector("#bio")?.remove();
    root.querySelector("#meter")?.remove();
    root.getElementById("dlg").close();
  };
};
