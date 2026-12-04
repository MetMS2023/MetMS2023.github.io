(function () {
  const lang = document.documentElement.lang.startsWith("zh") ? "zh" : "en";
  const videos = window.AI_VIDEOS || [];
  const reel = document.getElementById("video-reel");
  const filterBar = document.getElementById("filter-bar");

  const I18N = {
    zh: {
      all: "全部",
      explainer: "原理教学",
      news: "动态速递",
      bili: "B 站",
      openBili: "在 B 站打开 ↗",
      openYt: "在 YouTube 打开 ↗",
      empty: "该分类下暂时还没有视频。"
    },
    en: {
      all: "All",
      explainer: "Explainers",
      news: "Trend Briefs",
      bili: "Bilibili",
      openBili: "Open on Bilibili ↗",
      openYt: "Watch on YouTube ↗",
      empty: "No videos in this category yet."
    }
  }[lang];

  let activeCat = "all";

  function parseVideo(url) {
    const s = (url || "").trim();
    const bv = s.match(/(BV[0-9A-Za-z]+)/i);
    if (bv || /bilibili\.com|b23\.tv/i.test(s)) {
      const bvid = bv ? bv[1] : s;
      return {
        platform: "bili",
        label: I18N.bili,
        openText: I18N.openBili,
        watchUrl: `https://www.bilibili.com/video/${encodeURIComponent(bvid)}`,
        embedUrl: `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(bvid)}&page=1&high_quality=1&danmaku=0&autoplay=0`
      };
    }
    const yt = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    const yid = yt ? yt[1] : s;
    return {
      platform: "yt",
      label: "YouTube",
      openText: I18N.openYt,
      watchUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(yid)}`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(yid)}?rel=0&modestbranding=1`
    };
  }

  function formatDate(iso) {
    const parts = (iso || "").split("-");
    return parts.length >= 2 ? `${parts[0]} / ${parts[1]}` : iso;
  }

  function renderFilters() {
    const counts = {
      all: videos.length,
      explainer: videos.filter((v) => v.category === "explainer").length,
      news: videos.filter((v) => v.category === "news").length
    };
    const cats = [
      { id: "all", label: I18N.all },
      { id: "explainer", label: I18N.explainer },
      { id: "news", label: I18N.news }
    ];

    filterBar.innerHTML = "";
    cats.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${c.id === "news" ? " is-news" : ""}${activeCat === c.id ? " active" : ""}`;
      btn.setAttribute("aria-pressed", String(activeCat === c.id));
      btn.innerHTML = `<span>${c.label}</span><span class="filter-count">${counts[c.id]}</span>`;
      btn.addEventListener("click", () => {
        activeCat = c.id;
        renderFilters();
        renderVideos();
      });
      filterBar.appendChild(btn);
    });
  }

  function renderVideos() {
    const list = activeCat === "all"
      ? videos
      : videos.filter((v) => v.category === activeCat);

    reel.innerHTML = "";
    if (!list.length) {
      reel.innerHTML = `<div class="empty-state">${I18N.empty}</div>`;
      return;
    }

    list.forEach((item, idx) => {
      const copy = item[lang] || item.zh || item.en;
      const info = parseVideo(item.url);
      const isNews = item.category === "news";
      const catLabel = isNews ? I18N.news : I18N.explainer;
      const numStr = String(idx + 1).padStart(2, "0");

      const iframeAttrs = info.platform === "bili"
        ? `src="${info.embedUrl}" scrolling="no" allowfullscreen sandbox="allow-top-navigation allow-same-origin allow-forms allow-scripts"`
        : `src="${info.embedUrl}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen`;

      const row = document.createElement("article");
      row.className = `video-row${isNews ? " is-news" : ""}`;
      row.innerHTML = `
        <div class="rail">
          <span class="num">${numStr}</span>
          <span class="date">${formatDate(item.date)}</span>
        </div>
        <div class="v-card">
          <div class="player-wrap">
            <iframe title="${copy.title}" loading="lazy" ${iframeAttrs}></iframe>
          </div>
          <div class="v-body">
            <div class="v-top-meta">
              <div class="v-badges">
                <span class="cat-pill${isNews ? " news" : ""}">${catLabel}</span>
                <span class="plat ${info.platform}"><span class="plat-dot"></span>${info.label}</span>
                ${item.duration ? `<span class="dur">${item.duration}</span>` : ""}
              </div>
              <a class="ext" href="${info.watchUrl}" target="_blank" rel="noopener noreferrer">${info.openText}</a>
            </div>
            <h2>${copy.title}</h2>
            <p>${copy.desc}</p>
          </div>
        </div>
      `;
      reel.appendChild(row);
    });
  }

  renderFilters();
  renderVideos();
})();
