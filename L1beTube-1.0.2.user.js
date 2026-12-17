// ==UserScript==
// @name         L1beTube — YouTube Toolkit
// @namespace    http://tampermonkey.net/
// @version      1.0.2
// @description  L1beTube 1.0.2 — настройки YouTube, темы, оформление и инструменты
// @match        *://*.youtube.com/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_info
// @grant        unsafeWindow
// @connect      youtube.com
// @connect      www.youtube.com
// @connect      *.youtube.com
// @connect      api.github.com
// @connect      googlevideo.com
// @connect      *.googlevideo.com
// @connect      cdn.jsdelivr.net
// @license      MIT
// ==/UserScript==
const RT_FONT_OPTIONS = [
  { id: "inter", name: "Inter", family: "Inter:wght@400;500;600;700", css: "Inter" },
  { id: "roboto", name: "Roboto", family: "Roboto:wght@400;500;700", css: "Roboto" },
  { id: "ubuntu", name: "Ubuntu", family: "Ubuntu:wght@400;500;700", css: "Ubuntu" },
  { id: "pt-sans", name: "PT Sans", family: "PT+Sans:wght@400;700", css: "PT Sans" },
  { id: "montserrat", name: "Montserrat", family: "Montserrat:wght@400;500;600;700", css: "Montserrat" },
  { id: "open-sans", name: "Open Sans", family: "Open+Sans:wght@400;500;600;700", css: "Open Sans" },
  { id: "lato", name: "Lato", family: "Lato:wght@400;700", css: "Lato" },
  { id: "nunito", name: "Nunito", family: "Nunito:wght@400;500;600;700", css: "Nunito" },
  { id: "rubik", name: "Rubik", family: "Rubik:wght@400;500;600;700", css: "Rubik" },
  { id: "manrope", name: "Manrope", family: "Manrope:wght@400;500;600;700", css: "Manrope" },
  { id: "source-sans", name: "Source Sans 3", family: "Source+Sans+3:wght@400;600;700", css: "Source Sans 3" },
  { id: "ibm-plex", name: "IBM Plex Sans", family: "IBM+Plex+Sans:wght@400;500;600;700", css: "IBM Plex Sans" },
];
;(async()=>{let a={hideUIElements:{name:"Скрыть лишнее",init(){d('#voice-search-button, #country-code, #footer, ytd-guide-section-renderer:nth-child(1) > div > ytd-guide-entry-renderer:nth-child(2), ytd-guide-section-renderer:has(> h3:not([hidden])), ytd-guide-section-renderer:has(a[href="/reporthistory"]), .annotation.annotation-type-custom.iv-branding, #reaction-control-panel, yt-multi-page-menu-section-renderer:nth-child(5), '+'[role="button"][aria-label="Добавить в очередь"], [role="button"][aria-label="Додати в чергу"] {display: none}'+'ytd-guide-section-renderer:nth-child(3) {border-bottom: none !important}a.ytp-next-button.ytp-button, a.ytp-prev-button.ytp-button, .ytp-jump-button, .ytp-button:has(.ytp-autonav-toggle-button[aria-checked="false"]), .ytp-subtitles-button:has(svg[fill-opacity="0.3"]), .ytp-button.ytp-remote-button, .ytp-button.ytp-miniplayer-button, .ytp-fullerscreen-edu-button-subtle, .ytSearchboxComponentReportButton, .ytSearchboxComponentYtdTextInputAssistantWrapper, button[id="infoButton"], #sponsor-button, .ytp-paid-content-overlay, .iv-branding, #movie_player > [class^="ytp-ce-"], .ytp-cards-teaser-text, ytm-paid-content-overlay-renderer, ytd-search-pyv-renderer, [class^="ytd-promoted-"], ytd-video-renderer + ytd-shelf-renderer, ytd-video-renderer + ytd-reel-shelf-renderer, #clarify-box, .ytd-watch-flexy.attached-message, ytd-popup-container tp-yt-paper-dialog ytd-single-option-survey-renderer, #donation-shelf ytd-donation-unavailable-renderer, .sparkles-light-cta, ytd-feed-nudge-renderer, .ytp-pause-overlay-container, ytd-menu-service-item-download-renderer, .ytp-settings-menu .ytp-panel-menu > .ytp-menuitem[role="menuitemcheckbox"], .ytp-settings-menu .ytp-panel-menu > .ytp-menuitem:has(path[d^="M12.33 1.00C12.22 1.00"]), ytd-rich-section-renderer:has(a[href^="/premium/"]), #newness-dot, .ytListItemViewModelNewContentIndicator, #teaser-carousel:has(> .ytVideoMetadataCarouselViewModelHost), ytd-mini-guide-entry-renderer:has(> a[aria-label="Shorts"]) {display: none !important}'+'ytd-download-button-renderer, yt-button-view-model:has(button:is([aria-label="Поделиться"], [aria-label="Создать клип"], [aria-label="Спасибо"], [aria-label="Показать текст видео"], '+'[aria-label="Поділитися"], [aria-label="Створити кліп"], [aria-label="Дякую"], [aria-label="Показати текстову версію"], '+'[aria-label="Share"], [aria-label="Clip"], [aria-label="Thank You"], [aria-label="Show text version"], [aria-label="Задавайте вопросы"])) {display: none}',"rt-hideUIElements")},cleanup(){document.getElementById("rt-hideUIElements")?.remove()}},pageAnimations:{name:"Плавные анимации",init(){if(document.readyState==="loading")d("body, ytd-app, #background.ytd-masthead, #chips-wrapper.ytd-feed-filter-chip-bar-renderer, yt-chip-cloud-chip-renderer[chip-style=STYLE_HOME_FILTER], yt-chip-cloud-chip-renderer[chip-style=STYLE_REFRESH_TO_NOVEL_CHIP], #guide-content.ytd-app, ytd-mini-guide-renderer, ytd-mini-guide-entry-renderer, #description.ytd-watch-metadata, yt-chip-cloud-chip-renderer[chip-style=STYLE_DEFAULT], .ytp-swatch-background-color, .header.ytd-playlist-panel-renderer, .badge-style-type-medium-grey.ytd-badge-supported-renderer, .playlist-items.ytd-playlist-panel-renderer, ytd-playlist-panel-video-renderer[selected][use-color-palette]{transition: background 1s cubic-bezier(.21,.98,1,1); animation: 1s rt-pageShow cubic-bezier(0, 0, 0.5, 1)} @keyframes rt-pageShow { 0% { opacity: 0; } 50% { opacity: 0; } 95% { opacity: 0.95; } 100% { opacity: 1; } }","rt-pageAnimations-load");d("ytd-video-renderer, ytd-channel-renderer, ytd-rich-item-renderer, ytd-playlist-video-renderer, ytd-playlist-renderer, .ytd-grid-renderer:is(ytd-grid-video-renderer, ytd-grid-playlist-renderer, ytd-grid-show-renderer, ytd-grid-channel-renderer, ytd-vertical-product-card-renderer), .ytd-item-section-renderer:is(ytd-radio-renderer, ytd-playlist-renderer, ytd-compact-video-renderer, ytd-compact-playlist-renderer, ytd-compact-radio-renderer, ytd-backstage-post-thread-renderer, ytd-channel-about-metadata-renderer, ytd-channel-video-player-renderer, ytd-message-renderer, ytd-background-promo-renderer), #description.ytd-watch-metadata, ytd-metadata-row-container-renderer, #description.ytd-video-secondary-info-renderer, ytd-video-primary-info-renderer, .arrow.yt-horizontal-list-renderer {animation: cubic-bezier(0.4, 0, 0.2, 1) fadeInUp .8s} @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px);}to {opacity: 1;transform: translateY(0px);}}","rt-pageAnimations-up"),d(".ytd-recognition-shelf-renderer:is(#avatars-container, #action-button), .ytd-channel-sub-menu-renderer:is(#sort-menu, ytd-menu-renderer), #subscribe-button.ytd-shelf-renderer, #menu:is(.ytd-watch-metadata, .ytd-rich-shelf-renderer, .ytd-shelf-renderer), #sort-filter.ytd-horizontal-card-list-renderer, ytd-menu-renderer.ytd-reel-shelf-renderer {animation: cubic-bezier(0.4, 0, 0.2, 1) fadeInLeft .8s} @keyframes fadeInLeft {from {opacity: 0;transform: translateX(20px);}to {opacity: 1;transform: translateX(0px);}}","rt-pageAnimations-left"),d("#text-container.ytd-recognition-shelf-renderer, #items:is(.yt-horizontal-list-renderer, .ytd-horizontal-card-list-renderer), h2:is(.ytd-rich-shelf-renderer, .ytd-shelf-renderer), #subtitle.ytd-shelf-renderer, #primary-items.ytd-channel-sub-menu-renderer, .ytd-watch-metadata:is(h1, ytd-badge-supported-renderer, #owner), .thumbnail-and-metadata-wrapper.ytd-playlist-header-renderer, h3.ytd-channel-featured-content-renderer, .ytd-horizontal-card-list-renderer:is(#header, #header-button), h2.ytd-reel-shelf-renderer {animation: cubic-bezier(0.4, 0, 0.2, 1) fadeInRight .8s;} @keyframes fadeInRight {from {opacity: 0;transform: translateX(-20px);}to {opacity: 1;transform: translateX(0px);}}","rt-pageAnimations-right"),setTimeout(()=>document.getElementById("rt-pageAnimations-load")?.remove(),3000)},cleanup(){document.querySelectorAll('style[id^="rt-pageAnimations"]').forEach((el)=>el.remove())}},customFont:{name:"Шрифт Ubuntu",init(){fetch("https://fonts.googleapis.com/css2?family=Ubuntu:wght@300&display=swap").then((r)=>r.text()).then((r)=>{if(n.customFont.enabled)d(r.replace(/font-family: '[^']+'/g,'font-family: "L1be Light"'),"rt-customFont-light")}).catch(()=>{});let e='font-family: "Ubuntu" !important';d(`@import url("https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;500;700&display=swap");yt-formatted-string.style-scope.ytd-rich-grid-media, span.style-scope.ytd-video-meta-block {${e}; font-weight: 400 !important; font-style: normal !important}span.style-scope.ytd-compact-radio-renderer {${e}; font-weight: 700 !important; font-style: normal !important}ytd-rich-grid-renderer.style-scope.ytd-two-column-browse-results-renderer, ytd-guide-section-renderer.style-scope.ytd-guide-renderer, .button.ytd-text-inline-expander, #title.ytd-structured-description-video-lockup-renderer, #subtitle.ytd-structured-description-video-lockup-renderer, h4.ytd-macro-markers-list-item-renderer, .metadata.ytd-notification-renderer, .metadata-stats.ytd-playlist-byline-renderer, .badge.ytd-badge-supported-renderer, #content-text.ytd-comment-view-model, #published-time-text.ytd-comment-view-model, #text.ytd-alert-with-button-renderer, #home-content-text.ytd-post-renderer, tp-yt-paper-button, #index.ytd-playlist-video-renderer, #channel-handle.ytd-active-account-header-renderer, ytd-active-account-header-renderer[enable-handles-account-menu-switcher] #account-name.ytd-active-account-header-renderer, .title.reel-player-header-renderer, ytd-video-meta-block:not([rich-meta]) #byline-container.ytd-video-meta-block, ytd-post-renderer[uses-compact-lockup] #author-text.yt-simple-endpoint.ytd-post-renderer, .ytSearchboxComponentInput, #inner-background.ytd-thumbnail-overlay-endorsement-renderer {${e}}#label.ytd-toggle-theme-compact-link-renderer {${e}; font-weight: 500 !important}yt-formatted-string.style-scope.ytd-toggle-button-renderer.style-default-active {${e}; font-weight: 700 !important}a.yt-simple-endpoint.style-scope.yt-formatted-string, tp-yt-paper-item.style-scope.ytd-guide-entry-renderer, iron-selector.style-scope.ytd-feed-filter-chip-bar-renderer, yt-formatted-string.title.style-scope.ytd-guide-entry-renderer, span.style-scope.ytd-rich-grid-slim-media, yt-formatted-string.style-scope.ytd-video-primary-info-renderer, div.style-scope.ytd-video-primary-info-renderer, div.top-level-buttons.style-scope.ytd-menu-renderer, div.style-scope.ytd-expander, a.yt-simple-endpoint.style-scope.ytd-rich-metadata-renderer, div.style-scope.ytd-rich-metadata-renderer, yt-formatted-string.less-button.style-scope.ytd-video-secondary-info-renderer, span.style-scope.yt-formatted-string, div.style-scope.yt-dropdown-menu, yt-formatted-string.style-scope.ytd-subscribe-button-renderer, yt-formatted-string.style-scope.ytd-button-renderer.style-suggestive.size-default, span.style-scope.ytd-compact-video-renderer, yt-formatted-string.style-scope.ytd-channel-name, yt-formatted-string.style-scope.ytd-button-renderer.style-default.size-default, yt-formatted-string.style-scope.ytd-toggle-button-renderer.style-text, yt-formatted-string.style-scope.yt-chip-cloud-chip-renderer, span.style-scope.ytd-compact-playlist-renderer, yt-formatted-string.message.style-scope.ytd-notification-renderer, yt-formatted-string.style-scope.ytd-simple-menu-header-renderer, yt-formatted-string.style-scope.ytd-compact-link-renderer, yt-formatted-string.title.style-scope.ytd-recognition-shelf-renderer, yt-formatted-string.subtitle.style-scope.ytd-recognition-shelf-renderer, span.style-scope.ytd-shelf-renderer, yt-formatted-string.style-scope.ytd-button-renderer.style-text.size-default, a.yt-simple-endpoint.style-scope.ytd-grid-video-renderer, yt-formatted-string.can-be-empty.style-scope.ytd-shelf-renderer, span.style-scope.ytd-grid-video-renderer, span.style-scope.ytd-badge-supported-renderer, yt-formatted-string.style-scope.ytd-channel-renderer, span.style-scope.ytd-channel-renderer, div.tab-content.style-scope.tp-yt-paper-tab, yt-formatted-string.style-scope.ytd-channel-about-metadata-renderer, yt-formatted-string.subheadline.style-scope.ytd-channel-about-metadata-renderer, ytd-browse.style-scope.ytd-page-manager, span.style-scope.ytd-rich-shelf-renderer, div span b, div div b, yt-formatted-string.style-scope.ytd-button-renderer, div.style-scope.yt-formatted-string, div.style-scope.ytd-watch-flexy, yt-formatted-string.more-button.style-scope.ytd-video-secondary-info-renderer, yt-formatted-string.style-scope.ytd-sponsorships-tier-renderer, yt-formatted-string.style-scope.ytd-sponsorships-offer-renderer, div.scrollable.style-scope.tp-yt-paper-dialog-scrollable, yt-formatted-string.style-scope.ytd-sponsorships-perk-renderer, div.header.style-scope.ytd-playlist-panel-renderer, yt-formatted-string.title.style-scope.ytd-playlist-panel-renderer, yt-formatted-string.publisher.style-scope.ytd-playlist-panel-renderer, span.style-scope.ytd-playlist-panel-video-renderer, button.style-scope.yt-icon-button, yt-formatted-string.style-scope.ytd-button-renderer.style-primary.size-default, span.view-count.style-scope.ytd-video-view-count-renderer, yt-formatted-string.style-scope.ytd-video-owner-renderer, button.ytp-button.ytp-settings-button.ytp-hd-quality-badge, div.ytp-bezel-text-wrapper, span.ytp-time-duration, span.ytp-time-current, div.ytp-left-controls, span.ytp-time-separator, a.yt-simple-endpoint.style-scope.ytd-playlist-video-renderer, div.ytp-chapter-title-content, span.ytp-time-display.notranslate, a.yt-simple-endpoint.style-scope.ytd-video-renderer, yt-formatted-string.style-scope.ytd-video-renderer, a.yt-simple-endpoint.style-scope.ytd-grid-playlist-renderer, span.ytp-caption-segment, a.ytp-title-link.yt-uix-sessionlink.ytp-title-fullerscreen-link, div.ytp-menuitem-label, #simplebox-placeholder.ytd-comment-simplebox-renderer, #label.ytd-playlist-add-to-option-renderer, .ytd-menu-title-renderer, .ytContentMetadataViewModelMediumText .ytContentMetadataViewModelMetadataText, .ytContentMetadataViewModelMetadataText, .ytLockupMetadataViewModelStandard.ytLockupMetadataViewModelRichGridLegacyTypography .ytLockupMetadataViewModelTitle, .ytLockupMetadataViewModelCompact .ytLockupMetadataViewModelTitle, .ytTruncatedTextMediumText, .ytTruncatedTextMediumText .ytTruncatedTextAbsoluteButton, .ytTruncatedTextMediumText .ytTruncatedTextBottomButton, .ytTruncatedTextMediumText .ytTruncatedTextInlineButton, .ytAttributionViewModelMediumText .ytAttributionViewModelAttributionText, .ytAttributionViewModelMediumText .ytAttributionViewModelBadge, .ytAttributionViewModelMediumText .ytAttributionViewModelSuffix, tp-yt-paper-dialog, .ytLockupMetadataViewModelStandard .ytLockupMetadataViewModelTitle, .ytListItemViewModelSubtitle {${e}; font-weight: 400 !important}.tp-yt-paper-tooltip[style-target=tooltip] {font-size: 1.45rem !important}.ytp-tooltip {font-size: 125% !important}yt-formatted-string.ytd-menu-service-item-renderer, ytd-text-inline-expander, ytd-rich-list-header-renderer[is-modern-sd] #title.ytd-rich-list-header-renderer, #time.ytd-macro-markers-list-item-renderer, #title.ytd-video-description-infocards-section-renderer, #subtitle.ytd-video-description-infocards-section-renderer, #guide-section-title.ytd-guide-section-renderer, .title.ytd-mini-guide-entry-renderer, .ytp-tooltip, .tp-yt-paper-tooltip[style-target=tooltip], #message.yt-live-chat-viewer-engagement-message-renderer, html, .html5-video-player, tp-yt-paper-toast.yt-notification-action-renderer, yt-formatted-string.ytd-menu-service-item-download-renderer, .more-button.ytd-comment-view-model, .less-button.ytd-comment-view-model, ytd-thumbnail-overlay-bottom-panel-renderer, ytd-thumbnail-overlay-toggle-button-renderer[use-expandable-tooltip] #label.ytd-thumbnail-overlay-toggle-button-renderer, ytd-thumbnail-overlay-hover-text-renderer, .ytChipShapeChip, .shortsLockupViewModelHostOutsideMetadataTitle, .shortsLockupViewModelHostMetadataSubhead, .ytChipShapeText, .animatedRollingNumberHost, ytd-watch-info-text, yt-popover, .ytBadgeShapeTypography, .ytTabShapeTab, .ytSpecButtonShapeNextHost, .ytListItemViewModelTitle {${'font-family: "L1be Light", "Ubuntu" !important'}}ytd-watch-metadata[title-headline-xs] h1.ytd-watch-metadata {font-family: "YouTube Sans"; font-weight: 600}.ytPlayerOverlayVideoDetailsRendererSingleLineTitle.ytPlayerOverlayVideoDetailsRendererTitle {font-family: "YouTube Sans"}`,"rt-customFont")},cleanup(){document.querySelectorAll('style[id^="rt-customFont"]').forEach((el)=>el.remove())}},
downloadVideo: {
  name: "Скачивание видео",
  group: "Видео",
  init() {
    if (!rtActive("downloadVideo")) return;
    const safeName = () => {
      const title =
        document.querySelector(
          "h1 yt-formatted-string, h1.ytd-watch-metadata",
        )?.textContent ||
        rtVid() ||
        "video";
      return (
        title.replace(/[\\/:*?"<>|]/g, " ").trim().slice(0, 80) || "video"
      );
    };
    const cleanName = (s) =>
      ("" + (s || ""))
        .replace(/[\\/:*?"<>|]/g, " ")
        .trim()
        .slice(0, 80) || "video";
    const saveBlob = (blob, filename) => {
      if (!blob || typeof blob.size !== "number" || typeof blob.slice !== "function" || blob.size < 16) {
        throw new Error("Пустой или повреждённый файл: получено меньше 16 байт");
      }
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = filename;
      link.rel = "noopener";
      link.style.display = "none";
      document.body.append(link);
      link.click();
      link.remove();
      // Даём браузеру время начать чтение Blob перед освобождением URL.
      setTimeout(() => URL.revokeObjectURL(objectUrl), 120000);
    };
    const saveViaAnchor = (url, filename) => {
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.rel = "noopener";
      document.body.append(a);
      a.click();
      a.remove();
    };
    const gmDownload = (url, onProgress) =>
      new Promise((resolve, reject) => {
        if (typeof GM_xmlhttpRequest !== "function") {
          reject(new Error("GM_xmlhttpRequest недоступен"));
          return;
        }
        GM_xmlhttpRequest({
          method: "GET",
          url,
          responseType: "blob",
          headers: { Referer: location.href },
          timeout: 180000,
          onprogress: (event) => {
            if (event && event.lengthComputable && event.total) {
              onProgress?.(Math.round((event.loaded / event.total) * 100));
            }
          },
          onload: (response) => {
            const status = Number(response.status) || 0;
            const blob = response.response;
            const headers = String(response.responseHeaders || "");
            const contentType =
              (blob && blob.type) ||
              (headers.match(/content-type:\s*([^\r\n]+)/i) || [])[1] ||
              "";
            if (status < 200 || status >= 300) {
              reject(new Error("HTTP " + status + (response.statusText ? " " + response.statusText : "")));
              return;
            }
            if (!blob || typeof blob.size !== "number" || typeof blob.slice !== "function" || blob.size < 16) {
              reject(new Error("Сервер вернул пустой файл"));
              return;
            }
            if (/text\/html|application\/(?:json|xml)/i.test(contentType)) {
              reject(new Error("Вместо медиаданных сервер вернул страницу или JSON"));
              return;
            }
            resolve(blob);
          },
          onerror: () => reject(new Error("Сетевая ошибка при загрузке")),
          ontimeout: () => reject(new Error("Тайм-аут при загрузке")),
          onabort: () => reject(new Error("Загрузка отменена")),
        });
      });
    const gmText = (method, url, data, headers) =>
      new Promise((resolve, reject) => {
        if (typeof GM_xmlhttpRequest !== "function") {
          reject(new Error("GM_xmlhttpRequest unavailable"));
          return;
        }
        GM_xmlhttpRequest({
          method: method,
          url: url,
          data: data || undefined,
          headers: headers || {},
          timeout: 15000,
          onload: (res) => {
            if (res.status >= 200 && res.status < 300)
              resolve(res.responseText || "");
            else reject(new Error("HTTP " + res.status));
          },
          onerror: () => reject(new Error("request error")),
          ontimeout: () => reject(new Error("request timeout")),
          onabort: () => reject(new Error("request aborted")),
        });
      });
    const fetchDownload = async (url, onProgress) => {
      const r = await fetch(url);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const contentType = r.headers.get("Content-Type") || "";
      if (/text\/html|application\/(?:json|xml)/i.test(contentType)) {
        throw new Error("Вместо медиаданных сервер вернул страницу или JSON");
      }
      const total = +r.headers.get("Content-Length") || 0;
      if (!r.body || !total) {
        const blob = await r.blob();
        if (blob.size < 16) throw new Error("Сервер вернул пустой файл");
        return blob;
      }
      const reader = r.body.getReader();
      const chunks = [];
      let loaded = 0;
      for (;;) {
        const part = await reader.read();
        if (part.done) break;
        chunks.push(part.value);
        loaded += part.value.length;
        onProgress?.(Math.round((loaded / total) * 100));
      }
      if (total > 0 && loaded !== total) {
        throw new Error(`Загрузка оборвалась: получено ${loaded} из ${total} байт`);
      }
      const blob = new Blob(chunks, { type: contentType || "application/octet-stream" });
      if (blob.size < 16) throw new Error("Сервер вернул пустой файл");
      return blob;
    };
    const validateMediaBlob = async (blob) => {
      if (!blob || typeof blob.size !== "number" || typeof blob.slice !== "function" || blob.size < 16) {
        throw new Error("Сервер вернул пустой файл");
      }
      const mime = String(blob.type || "").toLowerCase();
      if (/^(text\/|application\/(?:json|xml))/i.test(mime)) {
        throw new Error("Вместо видео сервер вернул текст или страницу ошибки");
      }
      const head = new Uint8Array(await blob.slice(0, 64).arrayBuffer());
      const ascii = Array.from(head.slice(0, 32), (x) => x >= 32 && x <= 126 ? String.fromCharCode(x) : " ").join("").trim().toLowerCase();
      if (/^(?:<!doctype html|<html|\{\s*["']?(?:error|message|status)|access denied|forbidden|video unavailable)/i.test(ascii)) {
        throw new Error("Вместо медиаданных получена страница ошибки");
      }
      const box = head.length >= 8 ? String.fromCharCode(head[4], head[5], head[6], head[7]) : "";
      const mp4Boxes = new Set(["ftyp", "styp", "moov", "moof", "mdat", "free", "skip", "sidx", "uuid"]);
      const isWebM = head.length >= 4 && head[0] === 0x1a && head[1] === 0x45 && head[2] === 0xdf && head[3] === 0xa3;
      const isMp4 = mp4Boxes.has(box);
      const isTransportStream = head.length > 0 && head[0] === 0x47 && (head.length < 189 || head[188] === 0x47);
      if (!(isWebM || isMp4 || isTransportStream || /^(video\/|audio\/)/i.test(mime))) {
        throw new Error("Полученный файл не похож на видео или аудио. Ссылка могла устареть");
      }
      return blob;
    };
    const downloadUrl = async (url, filename, onProgress, shouldSave = true) => {
      let blob = null;
      let lastErr = null;
      try {
        blob = await gmDownload(url, onProgress);
      } catch (e) {
        lastErr = e;
      }
      if (!blob) {
        try {
          blob = await fetchDownload(url, onProgress);
        } catch (e) {
          lastErr = e;
        }
      }
      try {
        await validateMediaBlob(blob);
      } catch (e) {
        throw new Error((e?.message || "Проверка файла не пройдена") + (lastErr ? " (первый запрос: " + (lastErr.message || "ошибка") + ")" : ""));
      }
      if (shouldSave) saveBlob(blob, filename);
      return blob;
    };
    const getStreamingData = async () => {
      try {
        const html = await (
          await fetch(location.href, { credentials: "include" })
        ).text();
        const marker = '"streamingData":';
        const idx = html.indexOf(marker);
        if (idx >= 0) {
          const start = html.indexOf("{", idx);
          if (start >= 0) {
            let depth = 0;
            let inString = false;
            let escaped = false;
            let end = -1;
            for (let i = start; i < html.length; i++) {
              const ch = html[i];
              if (inString) {
                if (escaped) escaped = false;
                else if (ch === "\\") escaped = true;
                else if (ch === '"') inString = false;
                continue;
              }
              if (ch === '"') inString = true;
              else if (ch === "{") depth++;
              else if (ch === "}") {
                depth--;
                if (depth === 0) { end = i; break; }
              }
            }
            if (end > start) {
              const data = JSON.parse(html.slice(start, end + 1));
              if (data?.formats?.length || data?.adaptiveFormats?.length) return data;
            }
          }
        }
      } catch {}
      const parsePlayerResponse = (value) => {
        if (!value) return null;
        let parsed = value;
        if (typeof parsed === "string") {
          try { parsed = JSON.parse(parsed); } catch { return null; }
        }
        return parsed?.streamingData || parsed || null;
      };
      // YouTube defines these globals in the page world. In Tampermonkey's
      // isolated world `window` may not expose them, so check unsafeWindow too.
      let data =
        parsePlayerResponse(pageWindow.ytInitialPlayerResponse) ||
        parsePlayerResponse(window.ytInitialPlayerResponse) ||
        parsePlayerResponse(pageWindow.ytplayer?.config?.args?.player_response) ||
        parsePlayerResponse(window.ytplayer?.config?.args?.player_response);
      if (!data) {
        const el = document.getElementById("ytInitialPlayerResponse");
        if (el?.textContent) data = parsePlayerResponse(el.textContent);
      }
      return data || null;
    };
    const heightDesc = (x, y) => (y.height || 0) - (x.height || 0);
    const labelHeight = (f) =>
      parseInt(f?.qualityLabel || f?.resolution || "0", 10) || 0;
    const AUDIO_ITAGS = new Set([
      "139", "140", "141", "249", "250", "251", "256", "258", "325", "328",
    ]);
    const streamMeta = new Map();
    const VIDEO_ITAG_HEIGHT = {
      160: 144, 133: 240, 134: 360, 135: 480, 136: 720, 137: 1080,
      18: 360, 22: 720, 43: 480, 242: 240, 243: 360, 244: 480, 245: 720,
      246: 1080, 247: 720, 248: 1080, 278: 144, 271: 1440, 272: 1440,
      308: 1440, 315: 2160, 313: 2160, 298: 720, 299: 1080, 394: 144,
      395: 240, 396: 360, 397: 480, 398: 720, 399: 1080, 400: 1440,
      401: 2160, 402: 2160, 571: 4320,
    };
    const registerStreamMetadata = (data) => {
      if (!data) return;
      const muxedItags = new Set((data.formats || []).map((format) => String(format?.itag || "")));
      for (const format of [...(data.formats || []), ...(data.adaptiveFormats || [])]) {
        const itag = String(format?.itag || "");
        const mime = String(format?.mimeType || "").toLowerCase();
        if (!itag || (!mime.startsWith("audio/") && !mime.startsWith("video/"))) continue;
        const audio = mime.startsWith("audio/");
        const height = Number(format.height) || parseInt(format.qualityLabel || "0", 10) || VIDEO_ITAG_HEIGHT[itag] || 0;
        streamMeta.set(itag, { audio, height, muxed: !audio && muxedItags.has(itag) });
        if (audio) AUDIO_ITAGS.add(itag);
      }
    };
    const segMap = new Map();
    const playerMap = new Map();
    let captureCutoff = Math.max(0, (performance.now?.() || 0) - 30000);
    const pageWindow =
      typeof unsafeWindow !== "undefined" && unsafeWindow
        ? unsafeWindow
        : window;
    const feedSeg = (rawUrl, startedAt = 0) => {
      if (startedAt && startedAt < captureCutoff) return;
      try {
        const u = new URL(rawUrl);
        if (!u.hostname.includes("googlevideo.com")) return;
        const itag = u.searchParams.get("itag");
        if (!itag) return;
        const meta = streamMeta.get(itag);
        const audio = meta ? meta.audio : AUDIO_ITAGS.has(itag);
        const entry = {
          url: rawUrl,
          itag: itag,
          height: audio ? 0 : (meta?.height || VIDEO_ITAG_HEIGHT[itag] || 0),
          audio: audio,
          muxed: !!meta?.muxed,
          at: Date.now(),
        };
        playerMap.set((audio ? "a:" : "v:") + itag, entry);
        if (u.searchParams.has("range")) return;
        if (!u.searchParams.has("sq")) return;
        segMap.set((audio ? "a:" : "v:") + itag, entry);
      } catch {}
    };
    const scanPerf = () => {
      for (const pw of [pageWindow, window]) {
        try {
          pw.performance
            ?.getEntriesByType("resource")
            ?.forEach((e) => feedSeg(e.name, e.startTime || 0));
        } catch {}
      }
    };
    let segObs = null;
    try {
      const PO =
        pageWindow.PerformanceObserver || window.PerformanceObserver;
      segObs = new PO((list) => {
        for (const e of list.getEntries()) feedSeg(e.name, e.startTime || 0);
      });
      segObs.observe({ type: "resource", buffered: true });
    } catch {}
    const onCaptureNavigationStart = () => {
      segMap.clear();
      playerMap.clear();
      streamMeta.clear();
      captureCutoff = performance.now();
    };
    const onCaptureNavigationFinish = () => scanPerf();
    document.addEventListener("yt-navigate-start", onCaptureNavigationStart);
    document.addEventListener("yt-navigate-finish", onCaptureNavigationFinish);
    scanPerf();
    const gmSegment = (url) =>
      new Promise((resolve, reject) => {
        if (typeof GM_xmlhttpRequest !== "function") {
          reject(new Error("GM_xmlhttpRequest unavailable"));
          return;
        }
        GM_xmlhttpRequest({
          method: "GET",
          url: url,
          responseType: "arraybuffer",
          headers: { Referer: location.href },
          timeout: 120000,
          onload: (res) => {
            if (
              res.status >= 200 &&
              res.status < 300 &&
              res.response &&
              res.response.byteLength > 0
            )
              resolve(res.response);
            else reject(new Error("HTTP " + res.status));
          },
          onerror: () => reject(new Error("segment error")),
          ontimeout: () => reject(new Error("segment timeout")),
          onabort: () => reject(new Error("segment aborted")),
        });
      });
    const fetchSegment = async (url) => {
      const r = await fetch(url);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const buf = await r.arrayBuffer();
      if (!buf.byteLength) throw new Error("empty segment");
      return buf;
    };
    const getSegment = async (url) => {
      try {
        return await gmSegment(url);
      } catch {
        return await fetchSegment(url);
      }
    };
    const setSq = (base, n) =>
      /[?&]sq=/.test(base)
        ? base.replace(/([?&]sq=)\d+/, "$1" + n)
        : base + "&sq=" + n;
    const validInitSegment = (buf) => {
      const arr = new Uint8Array(buf);
      if (arr.length < 8) return false;
      if (
        arr[0] === 0x1a &&
        arr[1] === 0x45 &&
        arr[2] === 0xdf &&
        arr[3] === 0xa3
      )
        return true;
      const t = String.fromCharCode(arr[4], arr[5], arr[6], arr[7]);
      return [
        "ftyp",
        "styp",
        "moov",
        "moof",
        "mdat",
        "free",
        "skip",
        "sidx",
        "uuid",
      ].includes(t);
    };
    const fetchSegments = async (baseUrl, setBtn, label, sink) => {
      const CONC = 4;
      const fetchOne = async (n) => {
        try {
          return { ok: true, buf: await getSegment(setSq(baseUrl, n)) };
        } catch (e) {
          return { ok: false, err: e };
        }
      };
      const pending = new Map();
      let nextFetch = 0;
      let nextWrite = 0;
      let total = 0;
      let lastSig = null;
      let repeat = 0;
      for (;;) {
        while (pending.size < CONC && nextFetch <= 10000) {
          pending.set(nextFetch, fetchOne(nextFetch));
          nextFetch++;
        }
        const p = pending.get(nextWrite);
        if (!p) break;
        pending.delete(nextWrite);
        const res = await p;
        if (!res.ok) break;
        const buf = res.buf;
        if (nextWrite === 0 && !validInitSegment(buf))
          throw new Error("invalid segment data");
        const arr = new Uint8Array(buf);
        const sig =
          arr.byteLength +
          ":" +
          (arr[0] ?? 0) +
          "," +
          (arr[1] ?? 0) +
          ":" +
          (arr[arr.length - 1] ?? 0) +
          "," +
          (arr[arr.length - 2] ?? 0);
        if (sig === lastSig) repeat++;
        else {
          lastSig = sig;
          repeat = 0;
        }
        if (repeat >= 3) throw new Error("segments do not advance");
        await sink(buf);
        total += buf.byteLength;
        setBtn(
          label +
            ": сегмент " +
            (nextWrite + 1) +
            ", " +
            (Math.round(total / 104857.6) / 10) +
            " МБ",
        );
        nextWrite++;
        if (nextWrite > 10000) break;
      }
      return total;
    };
    const downloadSegments = async (baseUrl, filename, setBtn, label) => {
      const isAudioFile = /\.m4a$/.test(filename);
      let writable = null;
      if (typeof window.showSaveFilePicker === "function") {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: filename,
            types: [
              {
                description: isAudioFile ? "Аудио" : "Видео",
                accept: isAudioFile
                  ? { "audio/mp4": [".m4a"] }
                  : { "video/mp4": [".mp4"] },
              },
            ],
          });
          writable = await handle.createWritable();
        } catch (e) {
          if (e?.name === "AbortError") {
            e.__rtUserCancel = true;
            throw e;
          }
          writable = null;
        }
      }
      const chunks = [];
      let total = 0;
      let failure = null;
      try {
        total = await fetchSegments(baseUrl, setBtn, label, async (buf) => {
          if (writable) await writable.write(buf);
          else chunks.push(buf);
        });
      } catch (e) {
        failure = e;
      }
      if (writable) {
        if (failure || !total) {
          try {
            await writable.abort();
          } catch {}
        } else {
          try {
            await writable.close();
          } catch {}
        }
      }
      if (failure) throw failure;
      if (!total) throw new Error("empty segments");
      if (!writable) saveBlob(new Blob(chunks), filename);
      return total;
    };
    let mp4boxPromise = null;
    const loadMP4Box = () => {
      if (window.MP4Box) return Promise.resolve(window.MP4Box);
      if (!mp4boxPromise) {
        mp4boxPromise = (async () => {
          const url =
            "https://cdn.jsdelivr.net/npm/mp4box@0.5.2/dist/mp4box.all.min.js";
          let text = null;
          try {
            text = await gmText("GET", url, null, null);
          } catch {}
          if (!text) {
            const r = await fetch(url);
            if (!r.ok) throw new Error("MP4Box load failed");
            text = await r.text();
          }
          (0, eval)(text);
          const M =
            window.MP4Box ||
            (typeof MP4Box !== "undefined" ? MP4Box : null);
          if (!M) throw new Error("MP4Box unavailable");
          return M;
        })().catch((e) => {
          mp4boxPromise = null;
          throw e;
        });
      }
      return mp4boxPromise;
    };
    const parseMp4 = (M, chunks) =>
      new Promise((resolve, reject) => {
        const f = M.createFile();
        let info = null;
        const samples = [];
        f.onError = (e) =>
          reject(e instanceof Error ? e : new Error("mp4 parse error"));
        f.onReady = (inf) => {
          info = inf;
          f.onSamples = (id, user, ss) => {
            for (const s of ss) samples.push(s);
          };
          for (const t of inf.tracks)
            f.setExtractionOptions(t.id, null, { nbSamples: 1000000 });
          f.start();
        };
        try {
          let offset = 0;
          for (const c of chunks) {
            const ab = (
              c instanceof ArrayBuffer ? c : new Uint8Array(c).buffer
            ).slice(0);
            ab.fileStart = offset;
            offset += ab.byteLength;
            f.appendBuffer(ab);
          }
          f.flush();
        } catch (e) {
          reject(e);
          return;
        }
        setTimeout(() => {
          if (!info) {
            reject(new Error("mp4 info missing"));
            return;
          }
          const trak = f.getTrackById(info.tracks[0].id);
          const entry = trak?.mdia?.minf?.stbl?.stsd?.entries?.[0];
          if (!entry) reject(new Error("no sample entry"));
          else resolve({ track: info.tracks[0], entry, samples });
        }, 30);
      });
    const verifyMux = (M, buf) =>
      new Promise((resolve) => {
        let settled = false;
        const done = (v) => {
          if (!settled) {
            settled = true;
            resolve(v);
          }
        };
        try {
          const f = M.createFile();
          f.onError = () => done(false);
          f.onReady = (info) => done((info.tracks || []).length >= 2);
          const ab = buf.slice(0);
          ab.fileStart = 0;
          f.appendBuffer(ab);
          f.flush();
        } catch {
          done(false);
        }
        setTimeout(() => done(false), 3000);
      });
    const muxMp4 = async (M, vChunks, aChunks) => {
      const v = await parseMp4(M, vChunks);
      const a = await parseMp4(M, aChunks);
      if (!v.samples.length || !a.samples.length)
        throw new Error("no samples to mux");
      const out = M.createFile();
      const vId = out.addTrack({
        type: v.entry.type,
        width: v.entry.width || v.track.track_width || 320,
        height: v.entry.height || v.track.track_height || 240,
        timescale: v.track.timescale,
        duration: v.track.duration,
        hdlr: "vide",
        description_boxes: v.entry.boxes,
      });
      const sr = a.entry.samplerate || 44100;
      const aId = out.addTrack({
        type: a.entry.type,
        timescale: a.track.timescale,
        duration: a.track.duration,
        hdlr: "soun",
        channel_count: a.entry.channel_count || 2,
        samplesize: a.entry.samplesize || 16,
        samplerate: sr < 1000000 ? sr << 16 : sr,
        description_boxes: a.entry.boxes,
      });
      if (!vId || !aId) throw new Error("mux addTrack failed");
      for (const s of v.samples)
        out.addSample(vId, s.data, {
          duration: s.duration,
          dts: s.dts,
          cts: s.cts,
          is_sync: s.is_sync,
        });
      for (const s of a.samples)
        out.addSample(aId, s.data, {
          duration: s.duration,
          dts: s.dts,
          cts: s.cts,
          is_sync: s.is_sync,
        });
      const buf = out.getBuffer();
      if (!buf?.byteLength) throw new Error("mux produced empty file");
      return buf;
    };
    const downloadSegmentsAV = async (cand, setBtn) => {
      const vChunks = [];
      const aChunks = [];
      setBtn("Видео…");
      const vs = await fetchSegments(cand.vUrl, setBtn, "Видео", async (b) => {
        vChunks.push(b);
      });
      setBtn("Аудио…");
      const as = await fetchSegments(cand.aUrl, setBtn, "Аудио", async (b) => {
        aChunks.push(b);
      });
      if (!vs || !as) throw new Error("empty segments");
      let muxed = null;
      try {
        setBtn("Собираю файл…");
        const M = await loadMP4Box();
        muxed = await muxMp4(M, vChunks, aChunks);
        if (!(await verifyMux(M, muxed))) muxed = null;
      } catch (e) {
        console.warn("[L1beTube] mux failed", e);
        muxed = null;
      }
      if (muxed) {
        saveBlob(
          new Blob([muxed], { type: "video/mp4" }),
          cand.outName || cand.vName.replace(" (видео).mp4", ".mp4"),
        );
      } else {
        saveBlob(new Blob(vChunks, { type: "video/mp4" }), cand.vName);
        await new Promise((r) => setTimeout(r, 600));
        saveBlob(new Blob(aChunks, { type: "audio/mp4" }), cand.aName);
      }
      return vs + as;
    };
    const getWantedHeight = () => {
      const q = window.__rtDownloadQuality || localStorage.getItem("rt-download-quality") || "max";
      if (q === "max") return Infinity;
      return parseInt(q, 10) || Infinity;
    };
    const filterByQuality = (arr, wantH) => {
      if (wantH === Infinity) return arr;
      return arr.filter((f) => (f.height || 0) <= wantH);
    };
    const segmentCandidates = () => {
      scanPerf();
      const name = safeName();
      const wantH = getWantedHeight();
      const byHeightRecency = (a, b) => b.height - a.height || b.at - a.at;
      const byRecency = (a, b) => b.at - a.at;
      const vids = filterByQuality([...segMap.values()].filter((v) => !v.audio), wantH).sort(byHeightRecency);
      const auds = [...segMap.values()].filter((v) => v.audio).sort(byRecency);
      if (vids.length) {
        const muxed = vids.find((entry) => entry.muxed);
        if (muxed) return [{ kind: "segments", url: muxed.url, filename: name + ".mp4" }];
        const au = auds[0];
        return vids.slice(0, 2).map((v) => {
          if (v.itag === "18" || v.itag === "22" || v.itag === "43")
            return { kind: "segments", url: v.url, filename: name + ".mp4" };
          if (au && v.itag === vids[0].itag)
            return {
              kind: "segments-av",
              vUrl: v.url,
              aUrl: au.url,
              vName: name + " (видео).mp4",
              aName: name + " (аудио).m4a",
              outName: name + ".mp4",
            };
          return {
            kind: "segments",
            url: v.url,
            filename: name + " (без звука).mp4",
          };
        });
      }
      const isWholePlayerResource = (entry) => {
        try {
          const url = new URL(entry.url);
          return !url.searchParams.has("range") && !url.searchParams.has("sq") && !url.searchParams.has("rn");
        } catch { return false; }
      };
      // Do not mistake a single byte range or DASH fragment for a complete video.
      const pvids = [...playerMap.values()]
        .filter((v) => !v.audio && isWholePlayerResource(v))
        .sort(byHeightRecency);
      const pauds = [...playerMap.values()]
        .filter((v) => v.audio && isWholePlayerResource(v))
        .sort(byRecency);
      const pv = pvids[0];
      if (!pv) return [];
      if (pv.itag === "18" || pv.itag === "22" || pv.itag === "43")
        return [
          { kind: "single", native: true, url: pv.url, filename: name + ".mp4" },
        ];
      const pau = pauds[0];
      if (pau)
        return [
          {
            kind: "segments-av",
            vUrl: pv.url,
            aUrl: pau.url,
            vName: name + " (видео).mp4",
            aName: name + " (аудио).m4a",
            outName: name + ".mp4",
          },
        ];
      return [
        {
          kind: "segments",
          url: pv.url,
          filename: name + " (без звука).mp4",
        },
      ];
    };
    const directCandidates = async () => {
      const data = await getStreamingData();
      if (!data) return [];
      registerStreamMetadata(data);
      const name = safeName();
      const wantH = getWantedHeight();
      const isCompleteMediaUrl = (raw) => {
        try {
          const url = new URL(raw);
          if (url.protocol !== "https:") return false;
          if (!/(^|\.)googlevideo\.com$/i.test(url.hostname)) return false;
          // A URL containing byte-range or DASH segment parameters is not a full file.
          if (url.searchParams.has("range") || url.searchParams.has("sq") || url.searchParams.has("rn")) return false;
          return true;
        } catch { return false; }
      };
      const validFormats = (items) => [...(items || [])].filter((format) =>
        format?.url && isCompleteMediaUrl(format.url) && !format.signatureCipher && !format.cipher
      );
      const muxed = filterByQuality(
        validFormats(data.formats).filter((format) => /^video\/(?:mp4|webm)/i.test(format.mimeType || "")),
        wantH,
      ).sort((x, y) =>
        ((/^video\/mp4/i.test(y.mimeType || "") ? 1 : 0) - (/^video\/mp4/i.test(x.mimeType || "") ? 1 : 0)) || heightDesc(x, y),
      )[0];
      if (muxed) {
        const ext = /webm/i.test(muxed.mimeType || "") ? "webm" : "mp4";
        return [{ kind: "single", url: muxed.url, filename: name + "." + ext, expectedSize: Number(muxed.contentLength) || 0 }];
      }
      const adaptive = validFormats(data.adaptiveFormats);
      const vids = filterByQuality(
        adaptive.filter((format) => /^video\/mp4/i.test(format.mimeType || "")),
        wantH,
      ).sort(heightDesc);
      const auds = adaptive
        .filter((format) => /^audio\/mp4/i.test(format.mimeType || ""))
        .sort((x, y) => (+y.bitrate || 0) - (+x.bitrate || 0));
      const video = vids[0];
      const audio = auds[0];
      if (video && audio) {
        return [{
          kind: "av",
          vUrl: video.url,
          vName: name + " (видео).mp4",
          aUrl: audio.url,
          aName: name + " (аудио).m4a",
          outName: name + ".mp4",
          expectedVideoSize: Number(video.contentLength) || 0,
          expectedAudioSize: Number(audio.contentLength) || 0,
        }];
      }
      return [];
    };
    const attemptSingle = async (url, filename, setBtn) => {
      // Do not hand a stream URL directly to the browser download manager:
      // fetch and validate the response first so empty/error responses are never saved.
      const blob = await downloadUrl(url, filename, (percent) =>
        setBtn("Скачиваю… " + percent + "%"),
      );
      if (!blob || typeof blob.size !== "number" || typeof blob.slice !== "function" || blob.size < 16) {
        throw new Error("Получен пустой файл; сохранение отменено");
      }
      return blob.size;
    };
    const attemptCandidate = async (cand, setBtn) => {
      if (cand.kind === "segments")
        return downloadSegments(cand.url, cand.filename, setBtn, "Скачиваю");
      if (cand.kind === "segments-av")
        return downloadSegmentsAV(cand, setBtn);
      if (cand.kind === "anchor") {
        saveViaAnchor(cand.url, cand.filename);
        return -1;
      }
      if (cand.kind === "av") {
        setBtn("Скачиваю видео…");
        const videoBlob = await downloadUrl(cand.vUrl, cand.vName, (p) => setBtn("Видео… " + p + "%"), false);
        setBtn("Скачиваю аудио…");
        const audioBlob = await downloadUrl(cand.aUrl, cand.aName, (p) => setBtn("Аудио… " + p + "%"), false);
        setBtn("Объединяю видео и звук…");
        const M = await loadMP4Box();
        const merged = await muxMp4(M, [await videoBlob.arrayBuffer()], [await audioBlob.arrayBuffer()]);
        if (!(await verifyMux(M, merged))) throw new Error("Не удалось проверить объединённый MP4");
        const outName = cand.outName || String(cand.vName || "video (видео).mp4").replace(/\s*\(видео\)\.mp4$/i, ".mp4");
        const result = new Blob([merged], { type: "video/mp4" });
        saveBlob(result, outName);
        return result.size;
      }
      return attemptSingle(cand.url, cand.filename, setBtn, cand.native);
    };
    const tick = () => {
      const currentVideoId = rtVid();
      if (!currentVideoId) {
        document.querySelectorAll(".rt-download-btn").forEach((button) => button.remove());
        return;
      }
      const existing = [...document.querySelectorAll(".rt-download-btn")];
      if (existing.some((button) => button.dataset.videoId === currentVideoId)) return;
      existing.forEach((button) => button.remove());
      const bar = document.querySelector(
        "#top-level-buttons-computed, ytd-watch-metadata #actions, #actions.ytd-watch-metadata, #watch-flexy #actions, ytd-watch-flexy #top-level-buttons-computed, #above-the-fold #top-level-buttons-computed, ytd-watch-metadata #top-level-buttons-computed",
      );
      const playerControls = document.querySelector("#movie_player .ytp-right-controls");
      const playerRoot = document.querySelector("#movie_player");
      const host = bar || playerControls || playerRoot;
      if (!host) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "rt-download-btn";
      b.dataset.videoId = currentVideoId;
      b.textContent = "↓ Скачать";
      b.title = "Скачать доступный медиапоток этого видео";
      b.style.cssText = bar
        ? "display:inline-flex;align-items:center;justify-content:center;gap:6px;margin:0 8px 0 0;padding:0 15px;height:36px;border:1px solid var(--yt-spec-outline,#3b3b3b);border-radius:18px;background:var(--yt-spec-button-chip-background,#272727);color:var(--yt-spec-text-primary,#f1f1f1);font:500 13px Roboto,sans-serif;cursor:pointer;white-space:nowrap"
        : "display:inline-flex;align-items:center;justify-content:center;gap:5px;margin:0 6px;padding:0 9px;height:30px;border:1px solid rgba(255,255,255,.2);border-radius:7px;background:rgba(25,25,25,.92);color:#fff;font:500 12px Roboto,sans-serif;cursor:pointer;white-space:nowrap;vertical-align:middle";
      b.onclick = async () => {
        if (b.dataset.busy === "1") return;
        const id = rtVid();
        if (!id) return;
        b.dataset.busy = "1";
        b.disabled = true;
        const old = b.textContent;
        const setBtn = (t) => {
          if (b.isConnected) b.textContent = t;
        };
        try {
        const qualityOpts = [
          ["max", "Макс."],
          ["2160p", "4K"],
          ["1440p", "1440p"],
          ["1080p", "1080p"],
          ["720p", "720p"],
          ["480p", "480p"],
          ["360p", "360p"],
        ];
        let chosenQ = localStorage.getItem("rt-download-quality") || "max";
        window.__rtDownloadQuality = chosenQ;
        const shouldStart = await new Promise((resolve) => {
          let settled = false;
          const finish = (value) => {
            if (settled) return;
            settled = true;
            panel.remove();
            resolve(value);
          };
          const panel = document.createElement("div");
          panel.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.6);z-index:999999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)";
          const box = document.createElement("div");
          box.style.cssText = "background:linear-gradient(180deg,#26262e,#1a1a20);padding:24px;border-radius:16px;min-width:280px;max-width:340px;color:#fff;font-family:Roboto,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.08)";
          const title = document.createElement("div");
          title.textContent = "📥 Качество скачивания";
          title.style.cssText = "margin-bottom:16px;font-size:16px;font-weight:600;text-align:center";
          box.append(title);
          const grid = document.createElement("div");
          grid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px";
          qualityOpts.forEach(([v, t]) => {
            const btn = document.createElement("button");
            btn.textContent = t;
            btn.dataset.q = v;
            const sel = v === chosenQ;
            btn.style.cssText = "padding:12px 8px;background:" + (sel ? "linear-gradient(135deg,#527EFF,#3a6ae5)" : "rgba(255,255,255,.06)") + ";border:1px solid " + (sel ? "#527EFF" : "rgba(255,255,255,.1)") + ";border-radius:10px;color:#fff;cursor:pointer;font-size:14px;font-weight:500;transition:all .15s";
            btn.onclick = () => {
              chosenQ = v;
              localStorage.setItem("rt-download-quality", chosenQ);
              window.__rtDownloadQuality = chosenQ;
              finish(true);
            };
            grid.append(btn);
          });
          box.append(grid);
          const hint = document.createElement("div");
          hint.textContent = "Скачивание доступно, когда плеер отдаёт цельный поток";
          hint.style.cssText = "margin-top:14px;font-size:11px;color:#80858f;text-align:center";
          box.append(hint);
          const cancel = document.createElement("button");
          cancel.type = "button";
          cancel.textContent = "Отмена";
          cancel.style.cssText = "display:block;width:100%;margin-top:12px;padding:10px;border:1px solid rgba(255,255,255,.14);border-radius:10px;background:transparent;color:#ddd;cursor:pointer;font:500 13px Roboto,sans-serif";
          cancel.onclick = () => finish(false);
          box.append(cancel);
          panel.append(box);
          panel.onclick = (e) => { if (e.target === panel) finish(false); };
          document.body.append(panel);
        });
        if (!shouldStart) {
          setBtn(old);
          b.disabled = false;
          delete b.dataset.busy;
          return;
        }
        setBtn("Скачиваю…");
        const sources = [
          ["Поток текущего YouTube-плеера", () => directCandidates()],
          ["Медиаданные текущего воспроизведения", () => segmentCandidates()],
        ];
        let done = false;
        const fails = [];
        for (const entry of sources) {
          if (done) break;
          const label = entry[0];
          const fn = entry[1];
          try {
            setBtn("Ищу ссылку…");
            const cands = await fn();
            if (!cands?.length) fails.push(label + ": нет данных");
            for (const cand of cands || []) {
              if (done) break;
              try {
                const size = await attemptCandidate(cand, setBtn);
                rtToast(
                  size >= 0
                    ? "Скачано: " +
                        (Math.round((size / 1048576) * 10) / 10) +
                        " МБ (" +
                        label +
                        ")"
                    : "Скачивание началось (" + label + ")",
                );
                done = true;
              } catch (e) {
                if (e?.__rtUserCancel) {
                  done = true;
                  rtToast("Скачивание отменено");
                } else
                  fails.push(label + ": " + (e?.message || "ошибка загрузки"));
              }
            }
          } catch (e) {
            fails.push(label + ": " + (e?.message || "ошибка источника"));
          }
        }
        if (!done) {
          console.warn("[L1beTube] download failed", fails);
          try {
            localStorage.setItem("rt-download-log", fails.join(" | "));
          } catch {}
          rtToast("YouTube не предоставил прямой цельный поток. " + fails.join("; ").slice(0, 170));
        }
        } catch (error) {
          console.error("[L1beTube] unexpected download error", error);
          rtToast("Ошибка загрузки: " + (error?.message || "неизвестная ошибка").slice(0, 160));
        } finally {
          setBtn(old);
          b.disabled = false;
          delete b.dataset.busy;
        }
      };
      if (bar) bar.prepend(b);
      else if (playerControls) playerControls.append(b);
      else {
        b.style.position = "absolute";
        b.style.top = "12px";
        b.style.right = "12px";
        b.style.zIndex = "1000";
        playerRoot.append(b);
      }
    };
    const stop = rtObserve(tick, 900);
    this._c = () => {
      stop();
      segObs?.disconnect();
      document.removeEventListener("yt-navigate-start", onCaptureNavigationStart);
      document.removeEventListener("yt-navigate-finish", onCaptureNavigationFinish);
      document
        .querySelectorAll(".rt-download-btn")
        .forEach((x) => x.remove());
      rtInactive("downloadVideo");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
translateComments: {
  name: "Перевод комментариев",
  group: "Видео",
  init() {
    if (!rtActive("translateComments")) return;
    d(
      "ytd-comment-thread-renderer #content-text, ytd-comment-view-model #content-text{display:block}",
      "rt-translateComments-css",
    );
    const hash = (s) => {
      let h = 0;
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
      return "" + h + ":" + s.length;
    };
    const tick = () => {
      document
        .querySelectorAll(
          "ytd-comment-thread-renderer #content-text, ytd-comment-view-model #content-text",
        )
        .forEach((el) => {
          if (
            el.dataset.rtTr !== "done" &&
            el.dataset.rtHash &&
            hash(el.textContent.trim()) !== el.dataset.rtHash &&
            !el.dataset.rtOrig
          ) {
            delete el.dataset.rtTr;
            delete el.dataset.rtHash;
          }
          if (el.dataset.rtTr || el.querySelector(".rt-tr-btn")) return;
          const txt = el.textContent.trim();
          if (txt.length < 3) return;
          if (/[\u0400-\u04FF]/.test(txt) && !/[A-Za-z]/.test(txt)) return;
          el.dataset.rtHash = hash(txt);
          const b = document.createElement("button");
          b.className = "rt-tr-btn";
          b.type = "button";
          b.textContent = "Перевести";
          b.style.cssText =
            "display:inline-block;margin-top:4px;background:none;border:0;color:#3ea6ff;cursor:pointer;font:12px inherit;padding:0";
          b.onclick = async (ev) => {
            ev.stopPropagation();
            if (el.dataset.rtTr === "done") {
              el.textContent = el.dataset.rtOrig || txt;
              el.dataset.rtTr = "";
              b.textContent = "Перевести";
              return;
            }
            b.textContent = "Перевожу…";
            const out = await rtTranslate(el.dataset.rtOrig || txt);
            if (out) {
              el.dataset.rtOrig = el.dataset.rtOrig || txt;
              el.textContent = out;
              el.dataset.rtTr = "done";
              b.textContent = "Показать оригинал";
            } else {
              b.textContent = "Не удалось перевести";
              rtToast("Не удалось перевести комментарий");
            }
          };
          el.after(b);
        });
    };
    const stop = rtObserve(tick, 1500);
    this._c = () => {
      stop();
      document.querySelectorAll(".rt-tr-btn").forEach((x) => x.remove());
      rtInactive("translateComments");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
preferredQuality: {
  name: "Качество видео",
  group: "Видео",
  init() {
    if (!rtActive("preferredQuality")) return;
    const heightOf = (label) => {
      const map = {
        tiny: 240,
        small: 360,
        medium: 480,
        large: 720,
        hd720: 720,
        hd1080: 1080,
        hd1440: 1440,
        hd2160: 2160,
        highres: 4320,
        auto: 0,
      };
      if (map[label]) return map[label];
      const m = ("" + label).match(/(\d+)/);
      return m ? +m[1] : 0;
    };
    let chosen =
      window.__rtChosenQuality ||
      localStorage.getItem("rt-chosen-quality") ||
      "1080p";
    window.__rtChosenQuality = chosen;
    let dead = false;
    let autoBusy = false;
    let autoKey = "";
    let autoAt = 0;
    let apiKey = "";
    let apiAt = 0;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const settingsBtn = () =>
      document.querySelector(".ytp-button.ytp-settings-button");
    const isMenuOpen = () => {
      const b = settingsBtn();
      if (b) {
        const ex = b.getAttribute("aria-expanded");
        if (ex === "true" || ex === "false") return ex === "true";
      }
      const m = document.querySelector(".ytp-settings-menu");
      if (!m) return false;
      const s = getComputedStyle(m);
      return s.display !== "none" && s.visibility !== "hidden";
    };
    const applyByMenu = async (targetH) => {
      if (autoBusy || dead) return false;
      const btn = settingsBtn();
      if (!btn) return false;
      autoBusy = true;
      let clicked = false;
      try {
        if (!isMenuOpen()) btn.click();
        const started = Date.now();
        const deadline = started + 7000;
        let best = null;
        let bestH = -1;
        while (!dead && Date.now() < deadline && !clicked) {
          await sleep(250);
          const menu = document.querySelector(".ytp-settings-menu");
          if (!menu) continue;
          const items = [...menu.querySelectorAll(".ytp-menuitem")];
          if (!items.length) continue;
          const textOf = (it) =>
            (
              it.querySelector(".ytp-menuitem-label")?.textContent ||
              it.getAttribute("aria-label") ||
              ""
            ).trim();
          let exact = null;
          items.forEach((it) => {
            const mm = textOf(it).match(/^(\d{3,4})p/);
            if (!mm) return;
            const h = +mm[1];
            if (targetH === Infinity || h === targetH) exact = exact || it;
            const better =
              targetH === Infinity
                ? h > bestH
                : h <= targetH && h > bestH;
            if (better) {
              best = it;
              bestH = h;
            }
          });
          if (exact) {
            exact.click();
            clicked = true;
            break;
          }
          if (best && Date.now() - started > 3500) {
            best.click();
            clicked = true;
            break;
          }
          const q = items.find((it) =>
            /качество|quality/i.test(textOf(it)),
          );
          if (q) q.click();
        }
        await sleep(400);
        if (!dead && isMenuOpen()) btn.click();
      } catch {}
      autoBusy = false;
      return clicked;
    };
    const tick = () => {
      const id = rtVid();
      const p = rtApi();
      if (!id || !p) return;
      try {
        const want =
          window.__rtChosenQuality ||
          localStorage.getItem("rt-chosen-quality") ||
          chosen;
        if (want === "auto") return;
        const heightsSet = new Set();
        try {
          const sd = p.getPlayerResponse?.()?.streamingData;
          const fmts = [
            ...(sd?.adaptiveFormats || []),
            ...(sd?.formats || []),
          ];
          fmts.forEach((f) => {
            if (f.height && /^video\//.test(f.mimeType || "video/"))
              heightsSet.add(f.height);
          });
        } catch {}
        let levels = [];
        try {
          levels = p.getAvailableQualityLevels?.() || [];
        } catch {}
        levels.forEach((l) => {
          const h = heightOf(l);
          if (h >= 144) heightsSet.add(h);
        });
        const heights = [...heightsSet].sort((a, b) => a - b);
        if (!heights.length) return;
        const wantH =
          want === "max" ? Infinity : parseInt(want, 10) || 1080;
        let target = null;
        for (const h of heights) if (h <= wantH) target = h;
        if (!target) target = heights[0];
        let curH = 0;
        try {
          curH = heightOf(p.getPlaybackQuality?.() || "");
        } catch {}
        const key = id + ":" + (want === "max" ? "max" : target);
        const now = Date.now();
        if (curH !== target) {
          if (key !== apiKey || now - apiAt > 15000) {
            apiKey = key;
            apiAt = now;
            try {
              if (typeof p.setPlaybackQualityRange === "function")
                p.setPlaybackQualityRange(target + "p", target + "p");
            } catch {}
            try {
              const lvl = levels.find((l) => heightOf(l) === target);
              if (lvl && typeof p.setPlaybackQuality === "function")
                p.setPlaybackQuality(lvl);
            } catch {}
          }
        }
        if (key !== autoKey || (curH !== target && now - autoAt > 20000)) {
          autoKey = key;
          autoAt = now;
          const th = want === "max" ? Infinity : target;
          setTimeout(() => {
            if (dead) return;
            let nowH = 0;
            try {
              nowH = heightOf(rtApi()?.getPlaybackQuality?.() || "");
            } catch {}
            if (nowH !== th) applyByMenu(th);
          }, 900);
        }
      } catch {}
    };
    const stop = rtObserve(tick, 1500);
    this._c = () => {
      dead = true;
      stop();
      rtInactive("preferredQuality");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
remainingTime: {
  name: "Оставшееся время",
  group: "Видео",
  init() {
    if (!rtActive("remainingTime")) return;
    let durEl = null;
    let orig = "";
    let bound = null;
    const upd = () => {
      const v = rtVideo();
      if (!v || !isFinite(v.duration) || v.duration <= 0) return;
      const el = document.querySelector(".ytp-time-duration");
      if (el && el !== durEl) {
        durEl = el;
        orig = el.textContent;
      }
      if (el) el.textContent = "-" + rtFmtTime(v.duration - v.currentTime);
    };
    const tick = () => {
      const v = rtVideo();
      if (v && v !== bound) {
        bound?.removeEventListener("timeupdate", upd);
        bound = v;
        v.addEventListener("timeupdate", upd);
      }
      upd();
    };
    const stop = rtObserve(tick, 1200);
    this._c = () => {
      stop();
      bound?.removeEventListener("timeupdate", upd);
      if (durEl) durEl.textContent = orig;
      rtInactive("remainingTime");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
saveProgress: {
  name: "Сохранять прогресс",
  group: "Видео",
  init() {
    if (!rtActive("saveProgress")) return;
    let lastId = null;
    let bound = null;
    const saveNow = () => {
      const id = rtVid();
      const v = rtVideo();
      if (!id || !v || !isFinite(v.duration) || v.duration <= 0) return;
      const k = "rt-progress:" + id;
      if (v.currentTime > v.duration * 0.95 || v.currentTime < 5)
        localStorage.removeItem(k);
      else localStorage.setItem(k, "" + v.currentTime);
    };
    const onPause = () => saveNow();
    const tick = () => {
      const id = rtVid();
      const v = rtVideo();
      if (!id || !v) return;
      if (v !== bound) {
        bound?.removeEventListener("pause", onPause);
        bound = v;
        v.addEventListener("pause", onPause);
      }
      if (lastId !== id) {
        if (!isFinite(v.duration) || v.duration <= 0) return;
        lastId = id;
        const sec = parseFloat(localStorage.getItem("rt-progress:" + id) || "0");
        if (sec > 10 && sec < v.duration - 15 && v.currentTime < sec - 5) {
          try {
            v.currentTime = sec;
            rtToast("Продолжил с " + rtFmtTime(sec));
          } catch {}
        }
      }
    };
    const stop = rtObserve(tick, 2500);
    const iv = setInterval(saveNow, 5000);
    window.addEventListener("beforeunload", saveNow);
    this._c = () => {
      saveNow();
      stop();
      clearInterval(iv);
      window.removeEventListener("beforeunload", saveNow);
      bound?.removeEventListener("pause", onPause);
      rtInactive("saveProgress");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
noAutoPause: {
  name: "Без автопаузы",
  group: "Видео",
  init() {
    if (!rtActive("noAutoPause")) return;
    let wasPlaying = false;
    let timer = null;
    let bound = null;
    const onVis = () => {
      const v = rtVideo();
      if (document.hidden && v && !v.paused && !v.ended) wasPlaying = true;
      if (!document.hidden) wasPlaying = false;
    };
    const onPause = () => {
      const v = rtVideo();
      if (document.hidden && wasPlaying && v) {
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (document.hidden && v.paused) v.play().catch(() => {});
        }, 400);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    const tick = () => {
      const v = rtVideo();
      if (v && v !== bound) {
        bound?.removeEventListener("pause", onPause);
        bound = v;
        v.addEventListener("pause", onPause);
      }
    };
    const stop = rtObserve(tick, 1500);
    this._c = () => {
      stop();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVis);
      bound?.removeEventListener("pause", onPause);
      rtInactive("noAutoPause");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
fullscreenScroll: {
  name: "Прокрутка в полном экране",
  group: "Видео",
  init() {
    if (!rtActive("fullscreenScroll")) return;
    const scrollable = (el) => {
      while (el && el !== document.body) {
        const s = getComputedStyle(el);
        if (
          /(auto|scroll)/.test(s.overflowY) &&
          el.scrollHeight > el.clientHeight + 4
        )
          return el;
        el = el.parentElement;
      }
      return null;
    };
    const onWheel = (e) => {
      if (!document.fullscreenElement) return;
      const t = e.target;
      if (
        t?.closest?.(
          "input,textarea,select,[contenteditable],.ytp-chrome-bottom,.ytp-settings-menu,.ytp-popup",
        )
      )
        return;
      const sc = t instanceof Element ? scrollable(t) : null;
      if (sc) {
        sc.scrollTop += e.deltaY;
        e.preventDefault();
        return;
      }
      const rel = document.querySelector("#related, #comments");
      const sc2 = rel ? scrollable(rel) : null;
      if (sc2) {
        sc2.scrollTop += e.deltaY;
        e.preventDefault();
        return;
      }
      window.scrollBy(0, e.deltaY);
      e.preventDefault();
    };
    document.addEventListener("wheel", onWheel, {
      passive: false,
      capture: true,
    });
    this._c = () => {
      document.removeEventListener("wheel", onWheel, { capture: true });
      rtInactive("fullscreenScroll");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
playerKeysEverywhere: {
  name: "Клавиши плеера везде",
  group: "Видео",
  init() {
    if (!rtActive("playerKeysEverywhere")) return;
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.tagName === "SELECT" ||
          t.isContentEditable)
      )
        return;
      if (
        t?.closest?.(
          "#search-form, ytd-searchbox, #comment, tp-yt-paper-dialog",
        )
      )
        return;
      const v = rtVideo();
      if (!v) return;
      const k = e.key.toLowerCase();
      const seek = (d) => {
        v.currentTime = Math.min(
          Math.max(0, v.currentTime + d),
          v.duration || 1e9,
        );
      };
      if (k === "k") {
        e.preventDefault();
        e.stopPropagation();
        if (v.paused) v.play().catch(() => {});
        else v.pause();
      } else if (k === "j") seek(-10);
      else if (k === "l") seek(10);
      else if (k === "arrowleft") seek(e.shiftKey ? -10 : -5);
      else if (k === "arrowright") seek(e.shiftKey ? 10 : 5);
      else if (k === "arrowup") {
        e.preventDefault();
        v.volume = Math.min(1, v.volume + 0.1);
        v.muted = false;
        rtHud("🔊 " + Math.round(v.volume * 100) + "%");
      } else if (k === "arrowdown") {
        e.preventDefault();
        v.volume = Math.max(0, v.volume - 0.1);
        rtHud("🔉 " + Math.round(v.volume * 100) + "%");
      } else if (k === "m") {
        v.muted = !v.muted;
        rtHud(v.muted ? "🔇 Без звука" : "🔊 Со звуком");
      } else if (k === "f") {
        if (document.fullscreenElement)
          document.exitFullscreen().catch(() => {});
        else rtPlayer()?.requestFullscreen().catch(() => {});
      } else if (/^[0-9]$/.test(k) && v.duration) {
        e.preventDefault();
        v.currentTime = (v.duration * Number(k)) / 10;
      } else if (k === "<") {
        v.playbackRate = Math.max(0.25, +(v.playbackRate - 0.25).toFixed(2));
        rtHud("⏩ " + v.playbackRate + "×");
      } else if (k === ">") {
        v.playbackRate = Math.min(2, +(v.playbackRate + 0.25).toFixed(2));
        rtHud("⏩ " + v.playbackRate + "×");
      } else if (k === "c") {
        const p = rtApi();
        let done = false;
        try {
          const tr = p?.getSubtitlesTrack?.();
          if (tr?.languageCode) {
            p.setSubtitlesTrack(null);
            done = true;
          }
        } catch {}
        if (!done)
          document.querySelector(".ytp-subtitles-button")?.click();
      }
    };
    document.addEventListener("keydown", onKey, true);
    this._c = () => {
      document.removeEventListener("keydown", onKey, true);
      rtInactive("playerKeysEverywhere");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
autofocusPlayer: {
  name: "Автофокус на плеер",
  group: "Видео",
  init() {
    if (!rtActive("autofocusPlayer")) return;
    let lastId = null;
    let timer = null;
    const onClick = (e) => {
      if (e.target.closest?.("#movie_player")) rtPlayer()?.focus?.({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    const tick = () => {
      const p = rtPlayer();
      if (!p) return;
      if (!p.hasAttribute("tabindex")) p.setAttribute("tabindex", "0");
      const id = rtVid();
      if (!id || id === lastId) return;
      lastId = id;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const a = document.activeElement;
        if (a && (a.tagName === "INPUT" || a.isContentEditable)) return;
        if (
          document.querySelector(
            "tp-yt-paper-dialog[aria-hidden='false'], tp-yt-paper-dialog[opened]",
          )
        )
          return;
        rtPlayer()?.focus?.({ preventScroll: true });
      }, 700);
    };
    const stop = rtObserve(tick, 1500);
    this._c = () => {
      stop();
      clearTimeout(timer);
      document.removeEventListener("click", onClick);
      rtInactive("autofocusPlayer");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
wheelVolume: {
  name: "Громкость колесом",
  group: "Видео",
  init() {
    if (!rtActive("wheelVolume")) return;
    const onWheel = (e) => {
      if (e.ctrlKey) return;
      if (!e.target.closest?.("#movie_player")) return;
      const v = rtVideo();
      if (!v) return;
      e.preventDefault();
      const step = e.deltaY < 0 ? 0.05 : -0.05;
      v.volume = Math.min(1, Math.max(0, v.volume + step));
      if (step > 0) v.muted = false;
      rtHud((v.muted ? "🔇 " : "🔊 ") + Math.round(v.volume * 100) + "%");
    };
    document.addEventListener("wheel", onWheel, { passive: false });
    this._c = () => {
      document.removeEventListener("wheel", onWheel);
      rtInactive("wheelVolume");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
wheelSpeed: {
  name: "Скорость колесом",
  group: "Видео",
  init() {
    if (!rtActive("wheelSpeed")) return;
    const rates = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
    const onWheel = (e) => {
      if (!e.ctrlKey) return;
      if (!e.target.closest?.("#movie_player")) return;
      const v = rtVideo();
      if (!v) return;
      e.preventDefault();
      let i = rates.reduce(
        (best, r, idx) =>
          Math.abs(r - v.playbackRate) < Math.abs(rates[best] - v.playbackRate)
            ? idx
            : best,
        0,
      );
      i += e.deltaY < 0 ? 1 : -1;
      i = Math.min(rates.length - 1, Math.max(0, i));
      v.playbackRate = rates[i];
      rtHud("⏩ " + rates[i] + "×");
    };
    document.addEventListener("wheel", onWheel, { passive: false });
    this._c = () => {
      document.removeEventListener("wheel", onWheel);
      rtInactive("wheelSpeed");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
noLoudnessNormalization: {
  name: "Без выравнивания громкости",
  group: "Видео",
  init() {
    if (!rtActive("noLoudnessNormalization")) return;
    const re =
      /(выравнивание громкости|стабилизация громкости|нормализация громкости|normalize volume|loudness normalization)/i;
    const tick = () => {
      const menu = document.querySelector(".ytp-settings-menu .ytp-panel-menu");
      if (!menu) return;
      menu
        .querySelectorAll(".ytp-menuitem[role='menuitemcheckbox']")
        .forEach((item) => {
          if (item.dataset.rtOffDone) return;
          if (
            re.test(item.textContent || "") &&
            item.getAttribute("aria-checked") === "true"
          ) {
            item.dataset.rtOffDone = "1";
            item.click();
            rtToast("Выравнивание громкости отключено");
          }
        });
    };
    const stop = rtObserve(tick, 700);
    this._c = () => {
      stop();
      rtInactive("noLoudnessNormalization");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
noVoiceBoost: {
  name: "Без усиления голоса",
  group: "Видео",
  init() {
    if (!rtActive("noVoiceBoost")) return;
    const re =
      /(усиление голоса|усилить голос|улучшение голоса|улучшать голос|voice enhancement|enhance voice|voice clarity)/i;
    const tick = () => {
      const menu = document.querySelector(".ytp-settings-menu .ytp-panel-menu");
      if (!menu) return;
      menu
        .querySelectorAll(".ytp-menuitem[role='menuitemcheckbox']")
        .forEach((item) => {
          if (item.dataset.rtOffDone) return;
          if (
            re.test(item.textContent || "") &&
            item.getAttribute("aria-checked") === "true"
          ) {
            item.dataset.rtOffDone = "1";
            item.click();
            rtToast("Усиление голоса отключено");
          }
        });
    };
    const stop = rtObserve(tick, 700);
    this._c = () => {
      stop();
      rtInactive("noVoiceBoost");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
russianSubsFirst: {
  name: "Русские субтитры первыми",
  group: "Видео",
  init() {
    if (!rtActive("russianSubsFirst")) return;
    let doneId = null;
    const tick = () => {
      const id = rtVid();
      const p = rtApi();
      if (!id || !p || doneId === id) return;
      try {
        const tracks =
          p.getSubtitlesTracks?.() ||
          p.getPlayerResponse?.()?.captions?.playerCaptionsTracklistRenderer
            ?.captionTracks ||
          [];
        const tr =
          tracks.find((t) => /^ru($|-)/.test(t.languageCode || "")) ||
          tracks.find((t) =>
            /russian|русск/i.test(
              JSON.stringify(t.name || t.languageCode || ""),
            ),
          );
        if (!tr) return;
        if (typeof p.loadModule === "function") p.loadModule("captions");
        if (typeof p.setSubtitlesTrack === "function")
          p.setSubtitlesTrack(tr);
        doneId = id;
        rtToast("Русские субтитры включены");
      } catch {}
    };
    const stop = rtObserve(tick, 1800);
    this._c = () => {
      stop();
      rtInactive("russianSubsFirst");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
returnDislikes: {
  name: "Вернуть дизлайки",
  group: "Лента",
  init() {
    if (!rtActive("returnDislikes")) return;
    const cache = new Map();
    const retryAfter = new Map();
    const originals = new WeakMap();
    const inFlight = new Set();
    let active = true;
    const getLabel = (btn) => btn.querySelector(
      "#text span, #text, .yt-spec-button-shape-next__button-text-content",
    );
    const tick = async () => {
      const id = rtVid();
      if (!active || !id) return;
      const btn = document.querySelector("#dislike-button");
      if (!btn) return;
      const label = getLabel(btn);
      if (!label || btn.dataset.rtDislikeId === id) return;
      if (!originals.has(btn)) {
        originals.set(btn, {
          text: label.textContent,
          aria: btn.getAttribute("aria-label"),
        });
      }
      const apply = (val) => {
        if (!active || rtVid() !== id || !btn.isConnected) return;
        const count = Number(val?.dislikes);
        if (!Number.isFinite(count) || count < 0) return;
        btn.dataset.rtDislikeId = id;
        label.textContent = rtFmtNum(count);
        btn.setAttribute("aria-label", `Дизлайков: ${rtFmtNum(count)}`);
      };
      if (cache.has(id)) {
        apply(cache.get(id));
        return;
      }
      if (Date.now() < (retryAfter.get(id) || 0) || inFlight.has(id)) return;
      inFlight.add(id);
      try {
        const r = await fetch(
          "https://www.returnyoutubedislikeapi.com/votes?videoId=" +
            encodeURIComponent(id),
          { credentials: "omit", cache: "no-store" },
        );
        if (!r.ok) throw new Error("Return YouTube Dislike: HTTP " + r.status);
        const j = await r.json();
        if (!Number.isFinite(Number(j?.dislikes))) throw new Error("Некорректный ответ API");
        const val = { likes: Number(j.likes) || 0, dislikes: Number(j.dislikes) };
        cache.set(id, val);
        apply(val);
      } catch (error) {
        const status = Number(error?.message?.match(/HTTP (\d+)/)?.[1] || 0);
        retryAfter.set(id, Date.now() + (status === 429 ? 60000 : 20000));
        console.warn("[L1beTube] не удалось получить дизлайки", error);
      } finally {
        inFlight.delete(id);
      }
    };
    const stop = rtObserve(tick, 1500);
    this._c = () => {
      active = false;
      stop();
      document.querySelectorAll("#dislike-button").forEach((btn) => {
        const original = originals.get(btn);
        const label = getLabel(btn);
        if (original && label) label.textContent = original.text;
        if (original?.aria == null) btn.removeAttribute("aria-label");
        else if (original) btn.setAttribute("aria-label", original.aria);
        delete btn.dataset.rtDislikeId;
      });
      rtInactive("returnDislikes");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
uploadDate: {
  name: "Дата и время публикации",
  group: "Лента",
  init() {
    if (!rtActive("uploadDate")) return;
    d(".rt-upload-date{display:inline-flex;align-items:center;padding:1px 8px;margin-left:6px;border:1px solid var(--rt-date-border,#3ea6ff);border-radius:999px;background:var(--rt-date-fill,rgba(62,166,255,.14));color:var(--yt-spec-text-primary,#f1f1f1);font-size:12px;line-height:1.5;white-space:nowrap}.rt-upload-date-watch{font-size:13px}", "rt-uploadDate-badge");
    const relativeDate = (text) => {
      const date = rtRelDate(text);
      if (!date) return null;
      const isRelative = /сегодня|только что|вчера|just now|today|yesterday|\d+\s*(?:секунд|минут|час|дн|недел|месяц|год|лет|second|minute|hour|day|week|month|year)/i.test(text || "");
      if (/вчера|yesterday/i.test(text || "")) {
        const now = new Date();
        date.setHours(now.getHours(), now.getMinutes(), now.getSeconds(), 0);
      }
      return { date, approximate: isRelative };
    };
    const formatBadgeDate = (date, hasTime, approximate = false) =>
      hasTime ? rtFmtDateTime(date, approximate) : rtFmtDate(date);
    const readPublishDate = (scope, includeJsonLD = false) => {
      const candidates = [];
      const add = (key, value) => {
        if (typeof value === "string" && value.trim()) candidates.push({ key, value: value.trim() });
      };
      scope.querySelectorAll('meta[itemprop="datePublished"],meta[itemprop="uploadDate"]').forEach((meta) => {
        add(meta.getAttribute("itemprop"), meta.content);
      });
      scope.querySelectorAll("time[datetime]").forEach((time) => add("datetime", time.getAttribute("datetime")));
      if (includeJsonLD) {
        const collect = (value) => {
          if (Array.isArray(value)) {
            value.forEach(collect);
          } else if (value && typeof value === "object") {
            add("datePublished", value.datePublished);
            add("uploadDate", value.uploadDate);
            Object.values(value).forEach((entry) => {
              if (entry && typeof entry === "object") collect(entry);
            });
          }
        };
        scope.querySelectorAll('script[type="application/ld+json"]').forEach((script) => {
          try { collect(JSON.parse(script.textContent || "null")); } catch {}
        });
      }
      const valid = candidates.map(({ key, value }) => ({
        key,
        value,
        date: new Date(value),
        hasTime: /[T ]\d{1,2}:\d{2}/.test(value),
      })).filter((candidate) => Number.isFinite(candidate.date.getTime()));
      return valid.find((candidate) => candidate.key === "datePublished" && candidate.hasTime) ||
        valid.find((candidate) => candidate.key === "uploadDate" && candidate.hasTime) ||
        valid.find((candidate) => candidate.hasTime) ||
        valid.find((candidate) => candidate.key === "datePublished") ||
        valid.find((candidate) => candidate.key === "uploadDate") ||
        valid[0] || null;
    };
    const tick = () => {
      const currentVideoId = rtVid();
      if (currentVideoId && location.pathname === "/watch") {
        const host = document.querySelector(
          "#info.ytd-watch-metadata, ytd-watch-metadata #info",
        );
        const existing = host?.querySelector(".rt-upload-date-watch");
        if (host && existing?.dataset.videoId !== currentVideoId) {
          existing?.remove();
          const publishDate = readPublishDate(document, true);
          let date = publishDate?.date || null;
          let hasTime = !!publishDate?.hasTime;
          let approximate = false;
          const dEl = document.querySelector(
            "ytd-watch-metadata #date yt-formatted-string, #info .date",
          );
          const relative = dEl ? relativeDate(dEl.textContent) : null;
          if (!hasTime && relative?.approximate) {
            date = relative.date;
            hasTime = true;
            approximate = true;
          } else if (!date && relative) {
            date = relative.date;
          }
          if (date && Number.isFinite(date.getTime())) {
            const s = document.createElement("span");
            s.className = "rt-upload-date rt-upload-date-watch";
            s.dataset.videoId = currentVideoId;
            s.textContent = formatBadgeDate(date, hasTime, approximate);
            if (approximate) s.title = "Время приблизительное: вычислено по относительной дате YouTube";
            host.append(s);
          }
        }
      }
      document
        .querySelectorAll(
          "ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer",
        )
        .forEach((card) => {
          const link = card.querySelector(
            "a#video-title-link, a[href^='/watch'], a[href^='/shorts']",
          );
          const href = link?.getAttribute("href") || "";
          const vid =
            href.match(/[?&]v=([\w-]{11})/)?.[1] ||
            href.match(/\/(?:shorts|live)\/([\w-]{11})/)?.[1];
          if (!vid || card.dataset.rtDateId === vid) return;
          card.querySelector(".rt-upload-date")?.remove();
          const metaEl =
            card.querySelector(
              "#metadata-line, ytd-video-meta-block #metadata-line, .metadata.ytd-video-meta-block",
            ) || card.querySelector("ytd-video-meta-block");
          if (!metaEl) return;
          const publishDate = readPublishDate(card);
          let date = publishDate?.date || null;
          let hasTime = !!publishDate?.hasTime;
          let approximate = false;
          const pub = card.querySelector("#published-time-text");
          const relative = pub ? relativeDate(pub.textContent) : null;
          if (!hasTime && relative?.approximate) {
            date = relative.date;
            hasTime = true;
            approximate = true;
          } else if (!date && relative) {
            date = relative.date;
          }
          if (!date) {
            const cand = [...metaEl.querySelectorAll("span")]
              .map((s) => s.textContent.trim())
              .filter(
                (t) => t && t.length < 40 && !/просмотр|views|подпис/i.test(t),
              );
            for (const tx of cand) {
              const candidate = relativeDate(tx);
              if (candidate) {
                date = candidate.date;
                hasTime = candidate.approximate;
                approximate = candidate.approximate;
                break;
              }
            }
          }
          if (!date) return;
          const s = document.createElement("span");
          s.className = "rt-upload-date";
          s.textContent = formatBadgeDate(date, hasTime, approximate);
          if (approximate) s.title = "Время приблизительное: вычислено по относительной дате YouTube";
          metaEl.append(s);
          card.dataset.rtDateId = vid;
        });
    };
    const stop = rtObserve(tick, 1500);
    this._c = () => {
      stop();
      document.querySelectorAll(".rt-upload-date").forEach((x) => x.remove());
      document
        .querySelectorAll("[data-rt-date-id]")
        .forEach((x) => x.removeAttribute("data-rt-date-id"));
      rtInactive("uploadDate");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
fullTitles: {
  name: "Заголовки целиком",
  group: "Лента",
  init() {
    d(
      "#video-title, #title.ytd-rich-grid-media, ytd-video-renderer #video-title, ytd-compact-video-renderer #video-title, ytd-rich-grid-media #video-title, ytd-playlist-video-renderer #video-title{white-space:normal !important;overflow:visible !important;text-overflow:clip !important;-webkit-line-clamp:unset !important;line-clamp:unset !important;display:block !important;max-height:none !important}",
      "rt-fullTitles",
    );
  },
  cleanup() { document.getElementById("rt-fullTitles")?.remove(); },
},
fourInRow: {
  name: "4 видео в ряд",
  group: "Лента",
  init() {
    d(
      "ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:4 !important}@media (max-width:1100px){ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:2 !important}}",
      "rt-fourInRow",
    );
  },
  cleanup() { document.getElementById("rt-fourInRow")?.remove(); },
},
markWatched: {
  name: "Помечать просмотренные",
  group: "Лента",
  init() {
    if (!rtActive("markWatched")) return;
    d(
      ".rt-watched ytd-thumbnail,.rt-watched #thumbnail{opacity:.55 !important}.rt-watched #video-title{opacity:.65 !important}.rt-watched{position:relative !important}.rt-watched-badge{position:absolute;top:8px;left:8px;z-index:5;background:rgba(0,0,0,.8);color:#fff;font:600 11px sans-serif;padding:3px 7px;border-radius:6px;pointer-events:none}",
      "rt-markWatched",
    );
    const tick = () => {
      document
        .querySelectorAll(
          "ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer",
        )
        .forEach((card) => {
          const link = card.querySelector("a[href^='/watch']");
          const vid = link
            ?.getAttribute("href")
            ?.match(/[?&]v=([\w-]{11})/)?.[1];
          if (!vid) return;
          const bar = card.querySelector(
            "ytd-thumbnail-overlay-progress-bar-renderer #progress, #progress.ytd-thumbnail-overlay-progress-bar-renderer",
          );
          let watched = false;
          if (bar) watched = parseFloat(bar.style.width) > 0;
          if (!watched)
            watched =
              parseFloat(localStorage.getItem("rt-progress:" + vid) || "0") >
              0;
          if (watched && !card.classList.contains("rt-watched")) {
            card.classList.add("rt-watched");
            const b = document.createElement("span");
            b.className = "rt-watched-badge";
            b.textContent = "✓ Просмотрено";
            card.append(b);
          } else if (!watched && card.classList.contains("rt-watched")) {
            card.classList.remove("rt-watched");
            card.querySelector(".rt-watched-badge")?.remove();
          }
        });
    };
    const stop = rtObserve(tick, 1800);
    this._c = () => {
      stop();
      document.querySelectorAll(".rt-watched").forEach((c) => {
        c.classList.remove("rt-watched");
        c.querySelector(".rt-watched-badge")?.remove();
      });
      rtInactive("markWatched");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
channelVideoCount: {
  name: "Число видео на канале",
  group: "Лента",
  init() {
    if (!rtActive("channelVideoCount")) return;
    const cache = new Map();
    let fetchingPath = null;
    const parseCount = (html) => {
      const m =
        html.match(/"numVideosText":\{"runs":\[\{"text":"([^"]+)"/) ||
        html.match(/([\d\u00a0]+)\s+(?:видео|videos)/i);
      return m ? (m[1] || "").trim() : null;
    };
    const tick = () => {
      const headMeta = document.querySelector(
        "ytd-channel-header-renderer #content-text-metadata, #channel-header-container #content-text, ytd-c4-tabbed-header-renderer #content-text",
      );
      const baseM = location.pathname.match(
        /^(\/(?:@[^/]+|channel\/[^/]+|c\/[^/]+|user\/[^/]+))/,
      );
      if (
        headMeta &&
        baseM &&
        !headMeta.querySelector(".rt-channel-count") &&
        !/видео|videos/i.test(headMeta.textContent || "") &&
        fetchingPath !== baseM[1]
      ) {
        fetchingPath = baseM[1];
        const key = location.origin + baseM[1] + "/videos";
        const applyHead = (val) => {
          if (!val || headMeta.querySelector(".rt-channel-count")) return;
          const s = document.createElement("span");
          s.className = "rt-channel-count";
          s.textContent = " • " + val;
          s.style.cssText = "color:var(--yt-spec-text-secondary)";
          headMeta.append(s);
        };
        if (cache.has(key)) applyHead(cache.get(key));
        else
          fetch(key, { credentials: "include" })
            .then((r) => r.text())
            .then((html) => {
              const val = parseCount(html);
              cache.set(key, val);
              applyHead(val);
            })
            .catch(() => {});
      }
      document.querySelectorAll("ytd-channel-renderer").forEach((card) => {
        const vc = card.querySelector("#videos-count");
        if (vc && vc.textContent.trim()) {
          vc.style.display = "inline-block";
          vc.style.visibility = "visible";
          return;
        }
        if (card.dataset.rtChanDone) return;
        const link = card.querySelector(
          "a[href^='/@'], a[href^='/channel/'], a[href^='/c/']",
        );
        const href = link?.getAttribute("href");
        if (!href) return;
        card.dataset.rtChanDone = "1";
        const url = location.origin + href.replace(/\/?$/, "") + "/videos";
        const applyCard = (val) => {
          if (!val || card.querySelector(".rt-channel-count")) return;
          const meta =
            card.querySelector("#metadata-line, #subscriber-count")
              ?.parentElement ||
            card.querySelector("ytd-video-meta-block");
          if (!meta) return;
          const s = document.createElement("span");
          s.className = "rt-channel-count";
          s.textContent = " • " + val;
          s.style.cssText = "color:var(--yt-spec-text-secondary)";
          meta.append(s);
        };
        if (cache.has(url)) applyCard(cache.get(url));
        else
          fetch(url, { credentials: "include" })
            .then((r) => r.text())
            .then((html) => {
              const val = parseCount(html);
              cache.set(url, val);
              applyCard(val);
            })
            .catch(() => {});
      });
    };
    const stop = rtObserve(tick, 1800);
    this._c = () => {
      stop();
      document
        .querySelectorAll(".rt-channel-count")
        .forEach((x) => x.remove());
      document
        .querySelectorAll("ytd-channel-renderer #videos-count")
        .forEach((x) => {
          x.style.removeProperty("display");
          x.style.removeProperty("visibility");
        });
      rtInactive("channelVideoCount");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
noChannelTrailer: {
  name: "Без трейлера канала",
  group: "Лента",
  init() {
    d(
      "ytd-channel-video-player-renderer, #channel-trailer-container, ytd-channel-featured-content-renderer #player-container{display:none !important}",
      "rt-noChannelTrailer",
    );
  },
  cleanup() { document.getElementById("rt-noChannelTrailer")?.remove(); },
},
searchNewTab: {
  name: "Поиск в новой вкладке",
  group: "Лента",
  init() {
    if (!rtActive("searchNewTab")) return;
    let lastAt = 0;
    let lastQ = "";
    const onSubmit = (e) => {
      const form = e.target;
      if (!(form instanceof HTMLFormElement) || !form.closest("ytd-searchbox"))
        return;
      const input = form.querySelector("input[name='search_query'], input#search");
      const q = input?.value.trim();
      if (!q) return;
      const now = Date.now();
      if (q === lastQ && now - lastAt < 1500) return;
      lastQ = q;
      lastAt = now;
      e.preventDefault();
      e.stopPropagation();
      window.open(
        "https://www.youtube.com/results?search_query=" +
          encodeURIComponent(q),
        "_blank",
      );
    };
    document.addEventListener("submit", onSubmit, true);
    this._c = () => {
      document.removeEventListener("submit", onSubmit, true);
      rtInactive("searchNewTab");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
channelFromRecommendations: {
  name: "Канал из рекомендаций",
  group: "Лента",
  init() {
    if (!rtActive("channelFromRecommendations")) return;
    d(
      ".rt-chan-force{display:block !important;visibility:visible !important}",
      "rt-channelFromRecommendations",
    );
    const tick = () => {
      document
        .querySelectorAll(
          "#related ytd-compact-video-renderer, ytd-rich-shelf-renderer ytd-rich-item-renderer, ytd-compact-video-renderer",
        )
        .forEach((card) => {
          const nameEl = card.querySelector("#channel-name");
          if (nameEl) {
            nameEl.classList.add("rt-chan-force");
            card
              .querySelector("#metadata-line")
              ?.classList.add("rt-chan-force");
            return;
          }
          const avatar = card.querySelector("a#avatar-link, #avatar-link");
          const nm =
            avatar?.getAttribute("aria-label")?.trim() ||
            avatar?.getAttribute("title")?.trim();
          const meta =
            card.querySelector("#metadata-line, ytd-video-meta-block");
          if (!meta) return;
          let s = card.querySelector(".rt-channel-from-rec");
          if (nm && !s) {
            s = document.createElement("span");
            s.className = "rt-channel-from-rec";
            s.style.cssText = "color:var(--yt-spec-text-secondary)";
            meta.prepend(s);
          }
          if (s && nm && s.textContent !== nm) s.textContent = nm;
        });
    };
    const stop = rtObserve(tick, 1500);
    this._c = () => {
      stop();
      document
        .querySelectorAll(".rt-channel-from-rec")
        .forEach((x) => x.remove());
      document
        .querySelectorAll(".rt-chan-force")
        .forEach((x) => x.classList.remove("rt-chan-force"));
      rtInactive("channelFromRecommendations");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
theme: {
  name: "Темы",
  group: "Интерфейс",
  init() {
    if (!rtActive("theme")) return;
    document.documentElement.classList.add("rt-theme-dark");
    d(
      "html.rt-theme-dark{--yt-spec-brand-background-primary:var(--rt-page,#0b0b10) !important;--yt-spec-background-primary:var(--rt-page,#0b0b10) !important;--yt-spec-background-secondary:var(--rt-surface,#14141c) !important;--yt-spec-button-chip-background:var(--rt-chip,#23232e) !important;--yt-spec-text-primary:var(--rt-text,#f1f1f4) !important;--yt-spec-text-secondary:var(--rt-muted,#a7a7b3) !important;--yt-spec-outline:var(--rt-border,#3a3a46) !important;--yt-spec-call-to-action:var(--rt-accent,#7aa2ff) !important}html.rt-theme-dark,html.rt-theme-dark body,html.rt-theme-dark ytd-app,html.rt-theme-dark #background.ytd-masthead,html.rt-theme-dark #guide-content.ytd-app{background-color:var(--rt-page,#0b0b10) !important;color:var(--rt-text,#f1f1f4) !important}html.rt-theme-dark ytd-masthead{background-color:var(--rt-header,#0b0b10) !important}",
      "rt-theme",
    );
    this._c = () => {
      document.documentElement.classList.remove("rt-theme-dark");
      rtInactive("theme");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
colorTheme: {
  name: "Настройка цветов",
  group: "Интерфейс",
  init() {
    this._c?.();
    this._c = null;
    document.getElementById("rt-colorTheme")?.remove();
    const defaults = {
      page: "#0f0f0f", surface: "#181818", header: "#0f0f0f", sidebar: "#111111",
      text: "#f1f1f1", muted: "#aaaaaa", accent: "#ff0033", accentText: "#ffffff",
      logo: "#ff0033", border: "#303030", chip: "#272727", input: "#121212",
      button: "#272727", progress: "#ff0033", player: "#ffffff", like: "#ffffff", dislike: "#ff0033",
    };
    let colors = { ...defaults };
    try {
      const saved = JSON.parse(localStorage.getItem("rt-colors") || "{}");
      for (const key of Object.keys(defaults)) {
        if (/^#[0-9a-f]{6}$/i.test(String(saved?.[key] || ""))) colors[key] = saved[key];
      }
    } catch {}
    window.__rtColors = colors;
    // Keep the browser-tab icon in sync with the selected logo color.
    // Original favicon attributes are restored when the color module is disabled.
    const faviconOriginals = new Map();
    let generatedFavicon = null;
    const updateFavicon = () => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="1.5" y="5" width="29" height="22" rx="7" fill="${colors.logo}"/><path d="M13 10.5v11L22 16z" fill="#fff"/></svg>`;
      const href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      const links = [...document.querySelectorAll('link[rel~="icon"],link[rel="shortcut icon"]')];
      if (!links.length) {
        if (!generatedFavicon) {
          generatedFavicon = document.createElement("link");
          generatedFavicon.id = "rt-managed-favicon";
          generatedFavicon.rel = "icon";
          generatedFavicon.type = "image/svg+xml";
          generatedFavicon.sizes = "any";
          (document.head || document.documentElement).append(generatedFavicon);
        }
        generatedFavicon.href = href;
        return;
      }
      for (const link of links) {
        if (!faviconOriginals.has(link)) {
          faviconOriginals.set(link, {
            href: link.getAttribute("href"),
            type: link.getAttribute("type"),
            sizes: link.getAttribute("sizes"),
          });
        }
        link.href = href;
        link.type = "image/svg+xml";
        link.sizes = "any";
      }
    };
    const restoreFavicon = () => {
      for (const [link, attrs] of faviconOriginals) {
        if (!link?.isConnected) continue;
        for (const key of ["href", "type", "sizes"]) {
          if (attrs[key] == null) link.removeAttribute(key);
          else link.setAttribute(key, attrs[key]);
        }
      }
      faviconOriginals.clear();
      generatedFavicon?.remove();
      generatedFavicon = null;
    };
    updateFavicon();
    const css = `
      :root {
        --rt-page:${colors.page}; --rt-surface:${colors.surface}; --rt-header:${colors.header}; --rt-sidebar:${colors.sidebar};
        --rt-text:${colors.text}; --rt-muted:${colors.muted}; --rt-accent:${colors.accent}; --rt-accent-text:${colors.accentText}; --rt-logo:${colors.logo};
        --rt-border:${colors.border}; --rt-chip:${colors.chip}; --rt-input:${colors.input}; --rt-button:${colors.button};
        --yt-spec-brand-background-primary:${colors.page} !important;
        --yt-spec-brand-background-solid:${colors.header} !important;
        --yt-spec-general-background-a:${colors.page} !important;
        --yt-spec-general-background-b:${colors.surface} !important;
        --yt-spec-general-background-c:${colors.surface} !important;
        --yt-spec-raised-background:${colors.surface} !important;
        --yt-spec-menu-background:${colors.surface} !important;
        --yt-spec-base-background:${colors.page} !important;
        --yt-spec-text-primary:${colors.text} !important;
        --yt-spec-text-secondary:${colors.muted} !important;
        --yt-spec-call-to-action:${colors.accent} !important;
        --yt-spec-icon-active:${colors.accent} !important;
        --yt-spec-button-chip-background:${colors.chip} !important;
        --yt-spec-outline:${colors.border} !important;
        --yt-spec-10-percent-layer:${colors.chip} !important;
        --rt-date-border:${colors.accent}; --rt-date-fill:${colors.accent}26;
      }
      html,body,ytd-app,#content,#page-manager,ytd-browse,ytd-watch-flexy,#primary,#secondary {
        background:var(--rt-page) !important; color:var(--rt-text) !important;
      }
      ytd-masthead,#masthead-container,#background.ytd-masthead {
        background:var(--rt-header) !important; border-color:var(--rt-border) !important;
      }
      #guide-content,ytd-guide-renderer,ytd-mini-guide-renderer {
        background:var(--rt-sidebar) !important; border-color:var(--rt-border) !important;
      }
      ytd-rich-grid-renderer,ytd-rich-section-renderer,ytd-watch-metadata,#below,#secondary,#related,#chat-container {
        color:var(--rt-text) !important;
      }
      ytd-menu-popup-renderer,tp-yt-paper-dialog,tp-yt-paper-listbox,ytd-popup-container #contentWrapper,
      ytd-multi-page-menu-renderer,#contentWrapper.ytd-popup-container {
        background:var(--rt-surface) !important; color:var(--rt-text) !important; border-color:var(--rt-border) !important;
      }
      yt-chip-cloud-chip-renderer,.ytChipShapeChip,.ytChipShapeButtonShape {
        background:var(--rt-chip) !important; border-color:var(--rt-border) !important; color:var(--rt-text) !important;
      }
      #search-form,.ytSearchboxComponentInput,.ytSearchboxComponentInputBox,#search-input input,input#search {
        background:var(--rt-input) !important; color:var(--rt-text) !important; border-color:var(--rt-border) !important;
      }
      #subscribe-button button,#subscribe-button yt-button-shape button,
      yt-button-shape button.yt-spec-button-shape-next--filled {
        background:var(--rt-accent) !important; color:var(--rt-accent-text) !important; border-color:var(--rt-accent) !important;
      }
      yt-button-shape button.yt-spec-button-shape-next--tonal,
      yt-button-shape button.yt-spec-button-shape-next--outline {
        background:var(--rt-button) !important; color:var(--rt-text) !important; border-color:var(--rt-border) !important;
      }
      .ytp-play-progress,.ytp-scrubber-button { background:${colors.progress} !important; border-color:${colors.progress} !important; }
      .ytp-load-progress { background:${colors.progress}66 !important; }
      .ytp-chrome-bottom .ytp-button,.ytp-chrome-bottom .ytp-button svg { color:${colors.player} !important; fill:${colors.player} !important; }
      /* Recolor the red brand mark only; the play triangle and wordmark keep their own colors. */
      ytd-topbar-logo-renderer #logo-icon-container svg > g:first-child > path:first-child,
      ytd-topbar-logo-renderer #logo-icon svg > g:first-child > path:first-child,
      ytd-topbar-logo-renderer svg > g:first-child > path:first-child,
      yt-icon#logo-icon svg > g:first-child > path:first-child,
      #logo-icon-container svg > g:first-child > path:first-child { fill:${colors.logo} !important; }
      #logo-icon-container svg path,#logo-icon svg path { transition:fill .16s ease; }
      ytd-topbar-logo-renderer #logo-icon-container, ytd-topbar-logo-renderer #logo-icon,
      yt-icon#logo-icon, #logo-icon-container { transition:filter .16s ease; }
      a.yt-simple-endpoint,yt-formatted-string, #video-title, #channel-name { color:inherit; }
      ytd-masthead,#masthead-container,#guide-content,ytd-guide-renderer,ytd-menu-popup-renderer,
      tp-yt-paper-dialog,.ytSearchboxComponentInput,.ytChipShapeChip { transition:background-color .18s ease,border-color .18s ease,color .18s ease; }
    `;
    d(css, "rt-colorTheme");
    const likeColor = colors.like;
    const dislikeColor = colors.dislike;
    const styled = new Map();
    const disliked = new Map();
    const remember = (el, prop, store = styled) => {
      if (!store.has(el)) store.set(el, {});
      const record = store.get(el);
      if (!(prop in record)) record[prop] = [el.style.getPropertyValue(prop), el.style.getPropertyPriority(prop)];
    };
    const paint = (el, color, store) => {
      remember(el, "color", store);
      el.style.setProperty("color", color, "important");
      if (["SVG", "PATH", "YT-ICON"].includes(String(el.tagName).toUpperCase())) {
        remember(el, "fill", store);
        el.style.setProperty("fill", color, "important");
      }
    };
    const restore = (el, store) => {
      const record = store.get(el);
      if (!record) return;
      for (const prop of Object.keys(record)) {
        const [value, priority] = record[prop];
        if (value) el.style.setProperty(prop, value, priority);
        else el.style.removeProperty(prop);
      }
      store.delete(el);
    };
    const descendants = (root) => {
      const result = [];
      const stack = [root];
      while (stack.length) {
        const el = stack.pop();
        if (!el) continue;
        if (el.nodeType === 1) result.push(el);
        if (el.shadowRoot) stack.push(el.shadowRoot);
        if (el.children) for (const child of [...el.children]) stack.push(child);
      }
      return result;
    };
    const updateReaction = (kind, color, store) => {
      const selector = kind === "like"
        ? "#like-button,ytd-like-button-renderer,#segmented-like-button"
        : "#dislike-button,ytd-dislike-button-renderer";
      const hosts = [...document.querySelectorAll(selector)];
      const seen = new Set();
      for (const host of hosts) {
        const all = descendants(host);
        const button = all.find((el) => el.tagName === "BUTTON" && el.getAttribute("aria-pressed") === "true") || all.find((el) => el.tagName === "BUTTON");
        const pressed = host.getAttribute("aria-pressed") === "true" || button?.getAttribute("aria-pressed") === "true";
        for (const el of (button ? descendants(button) : all)) {
          if (!["BUTTON", "SVG", "PATH", "YT-ICON"].includes(String(el.tagName).toUpperCase())) continue;
          seen.add(el);
          if (pressed) paint(el, color, store); else restore(el, store);
        }
      }
      for (const el of [...store.keys()]) if (!seen.has(el)) restore(el, store);
    };
    const logoStyled = new Map();
    const logoFilters = new Map();
    const applyLogoColor = () => {
      const roots = [...document.querySelectorAll(
        "ytd-topbar-logo-renderer,#logo-icon-container,yt-icon#logo-icon,#logo-icon"
      )];
      const seen = new Set();
      const seenFilters = new Set();
      const isBrandRed = (value) => {
        const normalized = String(value || "").toLowerCase().replace(/\s+/g, "");
        if (["#ff0000", "#f00", "#ff0033", "#f03", "red", "rgb(255,0,0)", "rgb(255,0,51)", "rgba(255,0,0,1)", "rgba(255,0,51,1)"].includes(normalized)) return true;
        const rgb = normalized.match(/rgba?\((\d+),(\d+),(\d+)/);
        return !!rgb && Number(rgb[1]) > 180 && Number(rgb[2]) < 90 && Number(rgb[3]) < 130;
      };
      for (const root of roots) {
        for (const el of descendants(root)) {
          if (!["PATH", "RECT", "CIRCLE", "POLYGON"].includes(String(el.tagName).toUpperCase())) continue;
          const originalFill = el.getAttribute("fill") || el.style?.fill || getComputedStyle(el).fill;
          if (logoStyled.has(el) || isBrandRed(originalFill)) {
            remember(el, "fill", logoStyled);
            el.style.setProperty("fill", colors.logo, "important");
            seen.add(el);
          }
        }
      }
      for (const el of [...logoStyled.keys()]) if (!seen.has(el)) restore(el, logoStyled);

      // YouTube periodically swaps its logo SVG. If its internal paths are inaccessible,
      // hue-rotate only the compact brand icon; white play mark remains white.
      const hasPath = seen.size > 0;
      if (!hasPath && colors.logo.toLowerCase() !== "#ff0033") {
        const iconHosts = [...document.querySelectorAll(
          "ytd-topbar-logo-renderer #logo-icon-container,ytd-topbar-logo-renderer #logo-icon,yt-icon#logo-icon,#logo-icon-container,ytd-topbar-logo-renderer"
        )];
        const hex = colors.logo.slice(1);
        const r = parseInt(hex.slice(0, 2), 16) / 255;
        const g = parseInt(hex.slice(2, 4), 16) / 255;
        const b = parseInt(hex.slice(4, 6), 16) / 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
        let hue = 0;
        if (delta) {
          if (max === r) hue = 60 * (((g - b) / delta) % 6);
          else if (max === g) hue = 60 * ((b - r) / delta + 2);
          else hue = 60 * ((r - g) / delta + 4);
        }
        const rotate = (hue - 348 + 360) % 360;
        for (const icon of iconHosts) {
          remember(icon, "filter", logoFilters);
          icon.style.setProperty("filter", `hue-rotate(${rotate}deg) saturate(1.18)`, "important");
          seenFilters.add(icon);
        }
      }
      for (const el of [...logoFilters.keys()]) if (!seenFilters.has(el)) restore(el, logoFilters);
      updateFavicon();
    };
    const applyReactions = () => {
      updateReaction("like", likeColor, styled);
      updateReaction("dislike", dislikeColor, disliked);
    };
    const applyAll = () => {
      applyReactions();
      applyLogoColor();
      window.dispatchEvent(new Event("l1betube:colors-changed"));
    };
    applyAll();
    let logoObserver = null;
    let scheduledApply = 0;
    const scheduleAll = () => {
      if (scheduledApply) return;
      scheduledApply = setTimeout(() => {
        scheduledApply = 0;
        if (document.visibilityState === "visible") applyAll();
      }, 180);
    };
    const onReactionClick = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest("#like-button,#dislike-button,ytd-like-button-renderer,ytd-dislike-button-renderer,#segmented-like-button")) return;
      setTimeout(() => { if (document.visibilityState === "visible") applyReactions(); }, 120);
    };
    const onNavigation = () => scheduleAll();
    // Observe only the header, where YouTube may replace the logo SVG.
    // The previous document-wide observer woke up on virtually every feed mutation.
    const headerRoot = document.querySelector("#masthead-container,ytd-masthead");
    if (headerRoot && typeof MutationObserver !== "undefined") {
      try {
        logoObserver = new MutationObserver(scheduleAll);
        logoObserver.observe(headerRoot, { subtree: true, childList: true });
      } catch {}
    }
    document.addEventListener("click", onReactionClick, true);
    document.addEventListener("yt-navigate-finish", onNavigation);
    const logoTimer = setInterval(() => {
      if (document.visibilityState === "visible") applyLogoColor();
    }, 5000);
    this._c = () => {
      try { logoObserver?.disconnect(); } catch {}
      clearInterval(logoTimer);
      if (scheduledApply) clearTimeout(scheduledApply);
      document.removeEventListener("click", onReactionClick, true);
      document.removeEventListener("yt-navigate-finish", onNavigation);
      for (const el of [...styled.keys()]) restore(el, styled);
      for (const el of [...disliked.keys()]) restore(el, disliked);
      for (const el of [...logoStyled.keys()]) restore(el, logoStyled);
      for (const el of [...logoFilters.keys()]) restore(el, logoFilters);
      restoreFavicon();
      document.getElementById("rt-colorTheme")?.remove();
    };
  },
  cleanup() { this._c?.(); this._c = null; },
},

studioLayout: {
  name: "Оформление Studio",
  group: "Интерфейс",
  init() {
    if (!rtActive("studioLayout")) return;
    const layoutDefaultsLocal = { cardWidth: 405, gap: 22, radius: 18, titleSize: 17, shortsWidth: 360, avatarSize: 46 };
    let layoutSettings = { ...layoutDefaultsLocal };
    try {
      const stored = JSON.parse(localStorage.getItem("rt-layout-settings") || "{}");
      for (const key of Object.keys(layoutDefaultsLocal)) {
        const value = Number(stored?.[key]);
        if (Number.isFinite(value)) layoutSettings[key] = value;
      }
    } catch {}
    layoutSettings.cardWidth = Math.min(520, Math.max(320, layoutSettings.cardWidth));
    layoutSettings.gap = Math.min(36, Math.max(10, layoutSettings.gap));
    layoutSettings.radius = Math.min(28, Math.max(0, layoutSettings.radius));
    layoutSettings.titleSize = Math.min(22, Math.max(14, layoutSettings.titleSize));
    layoutSettings.shortsWidth = Math.min(440, Math.max(280, layoutSettings.shortsWidth));
    layoutSettings.avatarSize = Math.min(60, Math.max(34, layoutSettings.avatarSize));
    document.documentElement.classList.add("rt-studio-layout");
    d(`
      :root{--rt-grid-min-card:${layoutSettings.cardWidth}px;--rt-grid-min-card-small:${Math.max(285, layoutSettings.cardWidth - 55)}px;--rt-grid-gap:${layoutSettings.gap}px;--rt-card-radius:${layoutSettings.radius}px;--rt-title-size:${layoutSettings.titleSize}px;--rt-shorts-card-width:${layoutSettings.shortsWidth}px;--rt-avatar-size:${layoutSettings.avatarSize}px}
      html.rt-studio-layout {
        --rt-studio-page: var(--rt-page, #151515);
        --rt-studio-surface: var(--rt-surface, #202020);
        --rt-studio-chip: var(--rt-chip, #292929);
      }
      html.rt-studio-layout body, html.rt-studio-layout ytd-app {
        background:var(--rt-studio-page) !important;
      }
      html.rt-studio-layout ytd-masthead,
      html.rt-studio-layout #masthead-container,
      html.rt-studio-layout #background.ytd-masthead {
        background:var(--rt-header,#171717) !important;
        border-bottom:1px solid var(--rt-border,#323232) !important;
        box-shadow:0 5px 24px rgba(0,0,0,.16) !important;
      }
      html.rt-studio-layout #guide-content,
      html.rt-studio-layout ytd-guide-renderer,
      html.rt-studio-layout ytd-mini-guide-renderer {
        background:var(--rt-sidebar,#151515) !important;
      }
      html.rt-studio-layout ytd-guide-entry-renderer #endpoint {
        display:flex !important;
        align-items:center !important;
        width:calc(100% - 14px) !important;
        max-width:calc(100% - 14px) !important;
        min-width:0 !important;
        min-height:42px !important;
        margin:2px 7px !important;
        padding:0 10px !important;
        box-sizing:border-box !important;
        overflow:hidden !important;
        border-radius:11px !important;
        transition:background .16s ease !important;
      }
      html.rt-studio-layout ytd-guide-entry-renderer #endpoint:hover {
        background:var(--rt-studio-chip) !important;
      }
      html.rt-studio-layout ytd-guide-entry-renderer[active] #endpoint,
      html.rt-studio-layout ytd-guide-entry-renderer[active] #endpoint:hover {
        background:var(--rt-studio-chip) !important;
      }
      /* Collapsed mini-guide: keep every icon and label inside YouTube's narrow rail. */
      html.rt-studio-layout ytd-mini-guide-renderer {
        width:72px !important;
        min-width:72px !important;
        max-width:72px !important;
        margin:0 !important;
        padding:0 !important;
        box-sizing:border-box !important;
        overflow-x:hidden !important;
      }
      html.rt-studio-layout ytd-mini-guide-renderer #items,
      html.rt-studio-layout ytd-mini-guide-renderer #items.ytd-mini-guide-renderer {
        display:flex !important;
        flex-direction:column !important;
        align-items:center !important;
        width:72px !important;
        min-width:72px !important;
        max-width:72px !important;
        margin:0 auto !important;
        padding:4px 0 !important;
        box-sizing:border-box !important;
        overflow-x:hidden !important;
      }
      html.rt-studio-layout ytd-mini-guide-entry-renderer {
        display:flex !important;
        align-items:center !important;
        justify-content:center !important;
        width:72px !important;
        min-width:72px !important;
        max-width:72px !important;
        margin:0 !important;
        padding:0 !important;
        box-sizing:border-box !important;
        overflow:hidden !important;
      }
      html.rt-studio-layout ytd-mini-guide-entry-renderer #endpoint {
        display:flex !important;
        flex-direction:column !important;
        align-items:center !important;
        justify-content:center !important;
        width:64px !important;
        min-width:64px !important;
        max-width:64px !important;
        height:64px !important;
        min-height:64px !important;
        max-height:64px !important;
        position:relative !important;
        left:auto !important;
        margin:3px auto !important;
        padding:6px 2px !important;
        box-sizing:border-box !important;
        overflow:hidden !important;
        border-radius:11px !important;
        text-align:center !important;
        transform:none !important;
      }
      html.rt-studio-layout ytd-mini-guide-entry-renderer #endpoint,
      html.rt-studio-layout ytd-mini-guide-entry-renderer #endpoint:hover,
      html.rt-studio-layout ytd-mini-guide-entry-renderer[active] #endpoint,
      html.rt-studio-layout ytd-mini-guide-entry-renderer[active] #endpoint:hover {
        border-radius:12px !important;
      }
      html.rt-studio-layout ytd-mini-guide-entry-renderer #icon,
      html.rt-studio-layout ytd-mini-guide-entry-renderer yt-icon {
        display:flex !important;
        align-items:center !important;
        justify-content:center !important;
        flex:0 0 24px !important;
        width:24px !important;
        min-width:24px !important;
        max-width:24px !important;
        height:24px !important;
        min-height:24px !important;
        margin:0 auto 4px !important;
      }
      html.rt-studio-layout ytd-mini-guide-entry-renderer #endpoint #icon,
      html.rt-studio-layout ytd-mini-guide-entry-renderer #endpoint yt-icon {
        padding:0 !important;
        border:0 !important;
        border-radius:0 !important;
        background:transparent !important;
        box-shadow:none !important;
        color:var(--yt-spec-text-primary,#f1f1f1) !important;
        --iron-icon-fill-color:var(--yt-spec-text-primary,#f1f1f1);
        --yt-icon-fill-color:var(--yt-spec-text-primary,#f1f1f1);
      }
      html.rt-studio-layout ytd-mini-guide-entry-renderer #endpoint #icon svg,
      html.rt-studio-layout ytd-mini-guide-entry-renderer #endpoint yt-icon svg {
        display:block !important;
        width:24px !important;
        height:24px !important;
      }
      html.rt-studio-layout ytd-mini-guide-entry-renderer #title {
        display:block !important;
        width:100% !important;
        max-width:100% !important;
        min-width:0 !important;
        margin:0 !important;
        padding:0 2px !important;
        box-sizing:border-box !important;
        overflow:hidden !important;
        color:var(--rt-text,#e5e7eb) !important;
        font-size:10px !important;
        line-height:1.15 !important;
        text-align:center !important;
        text-overflow:ellipsis !important;
        white-space:nowrap !important;
      }
      html.rt-studio-layout ytd-mini-guide-entry-renderer #endpoint > *,
      html.rt-studio-layout ytd-mini-guide-entry-renderer #endpoint yt-formatted-string {
        min-width:0 !important;
        max-width:100% !important;
        box-sizing:border-box !important;
      }
      html.rt-studio-layout yt-chip-cloud-chip-renderer,
      html.rt-studio-layout .ytChipShapeChip,
      html.rt-studio-layout .ytChipShapeButtonShape {
        border-radius:999px !important;
        overflow:hidden !important;
      }
      html.rt-studio-layout #search-form,
      html.rt-studio-layout .ytSearchboxComponentInputBox,
      html.rt-studio-layout .ytSearchboxComponentInput {
        border-radius:13px !important;
        overflow:hidden !important;
      }

      /* Real multi-card feed grid.
         Flatten YouTube's per-row wrappers so cards from all native rows share
         one responsive grid. auto-fill is intentional: it preserves empty
         column tracks on the final row, so one remaining card never stretches
         across the entire page. */
      html.rt-studio-layout ytd-browse[page-subtype="home"] #primary,
      html.rt-studio-layout ytd-browse[page-subtype="home"] #primary-inner,
      html.rt-studio-layout ytd-rich-grid-renderer {
        width:100% !important;
        max-width:none !important;
        min-width:0 !important;
        box-sizing:border-box !important;
      }
      html.rt-studio-layout ytd-rich-grid-renderer {
        --ytd-rich-grid-items-per-row:5 !important;
        --ytd-rich-grid-item-margin:20px !important;
      }
      html.rt-studio-layout ytd-rich-grid-renderer > #contents,
      html.rt-studio-layout ytd-rich-grid-renderer #contents.ytd-rich-grid-renderer {
        display:grid !important;
        grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--rt-grid-min-card,405px)),1fr)) !important;
        grid-auto-flow:row dense !important;
        align-items:start !important;
        justify-items:stretch !important;
        gap:var(--rt-grid-gap,22px) var(--rt-grid-gap,22px) !important;
        width:100% !important;
        max-width:none !important;
        min-width:0 !important;
        box-sizing:border-box !important;
      }
      html.rt-studio-layout ytd-rich-grid-renderer > #contents > ytd-rich-grid-row:not(:has(a[href*="/shorts/"])),
      html.rt-studio-layout ytd-rich-grid-renderer #contents.ytd-rich-grid-renderer > ytd-rich-grid-row:not(:has(a[href*="/shorts/"])) {
        display:contents !important;
        width:auto !important;
        max-width:none !important;
        min-width:0 !important;
      }
      html.rt-studio-layout ytd-rich-grid-row:not(:has(a[href*="/shorts/"])) #contents {
        display:contents !important;
        width:auto !important;
        max-width:none !important;
        min-width:0 !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) {
        display:block !important;
        width:auto !important;
        min-width:0 !important;
        max-width:none !important;
        flex:none !important;
        grid-column:auto !important;
        margin:0 !important;
        padding:11px !important;
        box-sizing:border-box !important;
        border:1px solid var(--rt-border,#323232) !important;
        border-radius:var(--rt-card-radius,18px) !important;
        background:var(--rt-studio-surface,#202020) !important;
        box-shadow:0 5px 18px rgba(0,0,0,.12) !important;
        transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])):hover {
        transform:translateY(-3px) !important;
        box-shadow:0 12px 28px rgba(0,0,0,.24) !important;
      }

      /* Shorts and other shelves span the whole feed width and stay horizontal. */
      html.rt-studio-layout ytd-reel-shelf-renderer,
      html.rt-studio-layout ytd-rich-section-renderer:has(a[href*="/shorts/"]),
      html.rt-studio-layout ytd-rich-shelf-renderer:has(a[href*="/shorts/"]),
      html.rt-studio-layout ytd-rich-grid-row:has(a[href*="/shorts/"]) {
        display:block !important;
        width:100% !important;
        max-width:none !important;
        min-width:0 !important;
        grid-column:1 / -1 !important;
        margin:22px 0 !important;
        box-sizing:border-box !important;
      }
      html.rt-studio-layout ytd-reel-shelf-renderer #items,
      html.rt-studio-layout ytd-rich-section-renderer:has(a[href*="/shorts/"]) #items,
      html.rt-studio-layout ytd-rich-shelf-renderer:has(a[href*="/shorts/"]) #items,
      html.rt-studio-layout ytd-rich-grid-row:has(a[href*="/shorts/"]) #contents {
        display:flex !important;
        flex-flow:row nowrap !important;
        align-items:stretch !important;
        gap:14px !important;
        width:100% !important;
        max-width:none !important;
        min-width:0 !important;
        overflow-x:auto !important;
        overflow-y:hidden !important;
        padding:5px 2px 15px !important;
        box-sizing:border-box !important;
        overscroll-behavior-x:contain !important;
        scroll-snap-type:x proximity !important;
        scrollbar-width:thin !important;
        scrollbar-color:var(--rt-border,#424b5b) transparent !important;
      }
      html.rt-studio-layout ytd-reel-shelf-renderer #items > *,
      html.rt-studio-layout ytd-rich-section-renderer:has(a[href*="/shorts/"]) #items > *,
      html.rt-studio-layout ytd-rich-shelf-renderer:has(a[href*="/shorts/"]) #items > *,
      html.rt-studio-layout ytd-rich-grid-row:has(a[href*="/shorts/"]) #contents > *,
      html.rt-studio-layout ytd-rich-item-renderer:has(a[href*="/shorts/"]) {
        flex:0 0 clamp(280px,22vw,var(--rt-shorts-card-width,360px)) !important;
        width:clamp(280px,22vw,var(--rt-shorts-card-width,360px)) !important;
        min-width:clamp(280px,22vw,var(--rt-shorts-card-width,360px)) !important;
        max-width:none !important;
        margin:0 !important;
        padding:6px !important;
        box-sizing:border-box !important;
        border:1px solid var(--rt-border,#323232) !important;
        border-radius:var(--rt-card-radius,15px) !important;
        background:var(--rt-studio-surface,#202020) !important;
        scroll-snap-align:start !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer #thumbnail,
      html.rt-studio-layout ytd-rich-item-renderer ytd-thumbnail,
      html.rt-studio-layout ytd-video-renderer ytd-thumbnail,
      html.rt-studio-layout ytd-reel-item-renderer #thumbnail,
      html.rt-studio-layout yt-thumbnail-view-model,
      html.rt-studio-layout .yt-thumbnail-view-model__image {
        border-radius:13px !important;
        overflow:hidden !important;
      }
      /* Full-size native YouTube video cards: preserve the 16:9 preview and use the full grid track. */
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) #content,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) #dismissible,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) ytd-rich-grid-media,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) .yt-lockup-view-model {
        width:100% !important;
        max-width:none !important;
        min-width:0 !important;
        box-sizing:border-box !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) #thumbnail,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) ytd-thumbnail,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) yt-thumbnail-view-model,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) .yt-thumbnail-view-model__image {
        display:block !important;
        width:100% !important;
        max-width:none !important;
        aspect-ratio:16 / 9 !important;
        height:auto !important;
        box-sizing:border-box !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) #thumbnail img,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) ytd-thumbnail img,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) .yt-thumbnail-view-model__image img {
        width:100% !important;
        height:100% !important;
        object-fit:cover !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) #details,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) #meta,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) #video-title-link,
      html.rt-studio-layout ytd-rich-item-renderer:not(:has(a[href*="/shorts/"])) .yt-lockup-metadata-view-model {
        width:100% !important;
        max-width:none !important;
        min-width:0 !important;
        box-sizing:border-box !important;
      }
      /* Shorts keep their native portrait shape, but receive the same complete card frame. */
      html.rt-studio-layout ytd-rich-item-renderer:has(a[href*="/shorts/"]) #thumbnail,
      html.rt-studio-layout ytd-reel-item-renderer #thumbnail,
      html.rt-studio-layout ytd-reel-item-renderer yt-thumbnail-view-model {
        aspect-ratio:9 / 16 !important;
        width:100% !important;
        overflow:hidden !important;
        border-radius:12px !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer:has(a[href*="/shorts/"]) #details,
      html.rt-studio-layout ytd-reel-item-renderer #details {
        padding:11px 5px 6px !important;
      }

      /* Readable titles, channel names and metadata on larger cards. */
      html.rt-studio-layout ytd-rich-item-renderer #video-title,
      html.rt-studio-layout ytd-video-renderer #video-title,
      html.rt-studio-layout .yt-lockup-metadata-view-model__title,
      html.rt-studio-layout ytd-reel-item-renderer #video-title {
        color:var(--rt-text,#f5f5f5) !important;
        font-size:var(--rt-title-size,17px) !important;
        line-height:1.48 !important;
        font-weight:650 !important;
        white-space:normal !important;
        overflow:visible !important;
        text-overflow:clip !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer #metadata-line,
      html.rt-studio-layout ytd-rich-item-renderer #channel-name,
      html.rt-studio-layout ytd-video-renderer #metadata-line,
      html.rt-studio-layout .yt-content-metadata-view-model__metadata-text {
        color:var(--rt-muted,#a5a5a5) !important;
        font-size:14px !important;
        line-height:1.5 !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer #avatar,
      html.rt-studio-layout ytd-rich-item-renderer #avatar-link,
      html.rt-studio-layout ytd-rich-item-renderer yt-avatar-shape,
      html.rt-studio-layout ytd-rich-item-renderer .yt-spec-avatar-shape,
      html.rt-studio-layout ytd-video-renderer #avatar,
      html.rt-studio-layout ytd-video-renderer #avatar-link {
        width:var(--rt-avatar-size,46px) !important;
        height:var(--rt-avatar-size,46px) !important;
        min-width:var(--rt-avatar-size,46px) !important;
        flex:0 0 var(--rt-avatar-size,46px) !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer #avatar img,
      html.rt-studio-layout ytd-rich-item-renderer #avatar-link img,
      html.rt-studio-layout ytd-rich-item-renderer yt-avatar-shape img,
      html.rt-studio-layout ytd-rich-item-renderer .yt-spec-avatar-shape img,
      html.rt-studio-layout ytd-video-renderer #avatar img,
      html.rt-studio-layout ytd-video-renderer #avatar-link img,
      html.rt-studio-layout yt-img-shadow#avatar img,
      html.rt-studio-layout .yt-spec-avatar-shape__image {
        display:block !important;
        width:100% !important;
        min-width:100% !important;
        max-width:100% !important;
        height:100% !important;
        min-height:100% !important;
        max-height:100% !important;
        aspect-ratio:1 / 1 !important;
        border-radius:50% !important;
        object-fit:cover !important;
        object-position:center !important;
        flex:0 0 auto !important;
      }
      /* Avatar host and its wrapper must not shrink in the metadata flex row. */
      html.rt-studio-layout ytd-rich-item-renderer #avatar,
      html.rt-studio-layout ytd-rich-item-renderer #avatar-link,
      html.rt-studio-layout ytd-rich-item-renderer #avatar-container,
      html.rt-studio-layout ytd-rich-item-renderer yt-avatar-shape,
      html.rt-studio-layout ytd-rich-item-renderer .yt-spec-avatar-shape,
      html.rt-studio-layout ytd-video-renderer #avatar,
      html.rt-studio-layout ytd-video-renderer #avatar-link,
      html.rt-studio-layout yt-img-shadow#avatar {
        display:block !important;
        flex:0 0 var(--rt-avatar-size,46px) !important;
        width:var(--rt-avatar-size,46px) !important;
        min-width:var(--rt-avatar-size,46px) !important;
        max-width:var(--rt-avatar-size,46px) !important;
        height:var(--rt-avatar-size,46px) !important;
        min-height:var(--rt-avatar-size,46px) !important;
        max-height:var(--rt-avatar-size,46px) !important;
        aspect-ratio:1 / 1 !important;
        border-radius:50% !important;
        overflow:hidden !important;
        box-sizing:border-box !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer #avatar-container,
      html.rt-studio-layout ytd-video-renderer #avatar-container {
        align-self:flex-start !important;
        flex-shrink:0 !important;
      }
      html.rt-studio-layout ytd-rich-item-renderer #avatar-container yt-img-shadow,
      html.rt-studio-layout ytd-rich-item-renderer #avatar-container yt-avatar-shape {
        width:100% !important;
        height:100% !important;
        min-width:100% !important;
        min-height:100% !important;
        aspect-ratio:1 / 1 !important;
      }
      html.rt-studio-layout ytd-menu-popup-renderer,
      html.rt-studio-layout tp-yt-paper-dialog,
      html.rt-studio-layout ytd-popup-container #contentWrapper {
        border:1px solid var(--rt-border,#323232) !important;
        border-radius:14px !important;
        box-shadow:0 16px 46px rgba(0,0,0,.38) !important;
      }
      @media(max-width:1100px) {
        html.rt-studio-layout ytd-rich-grid-renderer > #contents,
        html.rt-studio-layout ytd-rich-grid-renderer #contents.ytd-rich-grid-renderer {
          grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--rt-grid-min-card-small,350px)),1fr)) !important;
          gap:calc(var(--rt-grid-gap,22px) * .85) calc(var(--rt-grid-gap,22px) * .8) !important;
        }
        html.rt-studio-layout ytd-reel-shelf-renderer #items > *,
        html.rt-studio-layout ytd-rich-section-renderer:has(a[href*="/shorts/"]) #items > *,
        html.rt-studio-layout ytd-rich-shelf-renderer:has(a[href*="/shorts/"]) #items > *,
        html.rt-studio-layout ytd-rich-grid-row:has(a[href*="/shorts/"]) #contents > *,
        html.rt-studio-layout ytd-rich-item-renderer:has(a[href*="/shorts/"]) {
          flex-basis:var(--rt-shorts-card-width,360px) !important; width:var(--rt-shorts-card-width,360px) !important; min-width:var(--rt-shorts-card-width,360px) !important;
        }
      }
      @media(max-width:600px) {
        html.rt-studio-layout ytd-rich-grid-renderer > #contents,
        html.rt-studio-layout ytd-rich-grid-renderer #contents.ytd-rich-grid-renderer {
          grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr)) !important;
          gap:calc(var(--rt-grid-gap,22px) * .8) calc(var(--rt-grid-gap,22px) * .65) !important;
        }
        html.rt-studio-layout ytd-reel-shelf-renderer #items > *,
        html.rt-studio-layout ytd-rich-section-renderer:has(a[href*="/shorts/"]) #items > *,
        html.rt-studio-layout ytd-rich-shelf-renderer:has(a[href*="/shorts/"]) #items > *,
        html.rt-studio-layout ytd-rich-grid-row:has(a[href*="/shorts/"]) #contents > *,
        html.rt-studio-layout ytd-rich-item-renderer:has(a[href*="/shorts/"]) {
          flex-basis:min(82vw,340px) !important;
          width:min(82vw,340px) !important;
          min-width:min(82vw,340px) !important;
        }
      }
      @media(prefers-reduced-motion:reduce) {
        html.rt-studio-layout ytd-rich-item-renderer { transition:none !important; }
      }
    `, "rt-studioLayout");
    this._c = () => {
      document.documentElement.classList.remove("rt-studio-layout");
      document.getElementById("rt-studioLayout")?.remove();
      rtInactive("studioLayout");
    };
  },
  cleanup() { this._c?.(); this._c = null; },
},
chooseFont: {
  name: "Выбор шрифта",
  group: "Интерфейс",
  init() {
    if (!rtActive("chooseFont")) return;
    if (n.customFont?.enabled) { n.customFont.enabled = false; p("customFont"); saveSettings(); }
    const requestedFont = localStorage.getItem("rt-chosen-font") || "inter";
    const option = RT_FONT_OPTIONS.find((item) => item.id === requestedFont || item.name.toLowerCase() === String(requestedFont).toLowerCase()) || RT_FONT_OPTIONS[0];
    const linkId = "rt-chooseFont-fontlink";
    let link = document.getElementById(linkId);
    if (!link) {
      link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      (document.head || document.documentElement).append(link);
    }
    link.href = `https://fonts.googleapis.com/css2?family=${option.family}&display=swap`;
    const family = option.css.replace(/['\\]/g, "");
    d(`
      html body :is(yt-formatted-string,span,a,button,input,textarea,select,label,p,h1,h2,h3,h4,h5,yt-chip-cloud-chip-renderer,tp-yt-paper-item,.ytp-time-display,.ytp-tooltip,.ytp-menuitem-label,.ytLockupMetadataViewModelTitle,.ytListItemViewModelTitle) {
        font-family:'${family}',Arial,sans-serif !important;
      }
      html body .style-scope.style-scope { font-family:'${family}',Arial,sans-serif !important; }
    `, "rt-chooseFont");
    localStorage.setItem("rt-chosen-font", option.id);
    this._c = () => {
      document.getElementById(linkId)?.remove();
      document.getElementById("rt-chooseFont")?.remove();
      rtInactive("chooseFont");
    };
    rtToast("Шрифт: " + option.name);
  },
  cleanup() { this._c?.(); this._c = null; },
},
menuBtnOnHover: {
  name: "Кнопка «⋮» по наведению",
  group: "Интерфейс",
  init() {
    d(
      ".ytp-button.ytp-menu-button{opacity:0 !important;transition:opacity .15s !important}.ytp-chrome-bottom:hover .ytp-button.ytp-menu-button,.ytp-chrome-bottom:focus-within .ytp-button.ytp-menu-button,.ytp-button.ytp-menu-button:focus-visible{opacity:1 !important}ytd-rich-item-renderer #menu-button,ytd-video-renderer #menu-button,ytd-compact-video-renderer #menu-button{opacity:0 !important;transition:opacity .15s !important}ytd-rich-item-renderer:hover #menu-button,ytd-rich-item-renderer:focus-within #menu-button,ytd-video-renderer:hover #menu-button,ytd-video-renderer:focus-within #menu-button,ytd-compact-video-renderer:hover #menu-button,ytd-compact-video-renderer:focus-within #menu-button{opacity:1 !important}",
      "rt-menuBtnOnHover",
    );
  },
  cleanup() { document.getElementById("rt-menuBtnOnHover")?.remove(); },
},
tabIcon: {
  name: "Иконка вкладки",
  group: "Интерфейс",
  init() {
    if (!rtActive("tabIcon")) return;
    const originals = new Map();
    let createdLink = null;
    const getLogoColor = () => {
      try {
        const saved = JSON.parse(localStorage.getItem("rt-colors") || "{}");
        return /^#[0-9a-f]{6}$/i.test(saved?.logo || "") ? saved.logo : "#ff0033";
      } catch { return "#ff0033"; }
    };
    const apply = () => {
      const color = getLogoColor();
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="3" y="8" width="58" height="48" rx="15" fill="${color}"/><path d="M27 21.5 45 32 27 42.5z" fill="#fff"/></svg>`;
      const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      let links = [...document.querySelectorAll('link[rel~="icon"]')];
      if (!links.length) {
        createdLink = document.createElement("link");
        createdLink.rel = "icon";
        document.head.append(createdLink);
        links = [createdLink];
      }
      for (const link of links) {
        if (!originals.has(link)) originals.set(link, {
          href: link.getAttribute("href"),
          type: link.getAttribute("type"),
        });
        if (link.getAttribute("href") !== url) {
          link.setAttribute("type", "image/svg+xml");
          link.setAttribute("href", url);
        }
      }
    };
    const colorListener = () => apply();
    window.addEventListener("l1betube:colors-changed", colorListener);
    apply();
    const stop = rtObserve(apply, 1200);
    this._c = () => {
      stop();
      window.removeEventListener("l1betube:colors-changed", colorListener);
      for (const [link, original] of originals) {
        if (!link.isConnected) continue;
        if (original.href == null) link.removeAttribute("href");
        else link.setAttribute("href", original.href);
        if (original.type == null) link.removeAttribute("type");
        else link.setAttribute("type", original.type);
      }
      createdLink?.remove();
      originals.clear();
      rtInactive("tabIcon");
    };
  },
  cleanup() { this._c?.(); this._c = null; },
},
hideTitleCount: {
  name: "Скрыть «(3)» в названии",
  group: "Интерфейс",
  init() {
    if (!rtActive("hideTitleCount")) return;
    const clean = () => {
      const t = document.title;
      const n = t.replace(/^\s*\(\d+\)\s*/, "");
      if (n !== t) document.title = n;
    };
    clean();
    const stop = rtObserve(clean, 1000);
    let obs = null;
    const titleEl = document.querySelector("title");
    if (titleEl && typeof MutationObserver !== "undefined") {
      obs = new MutationObserver(clean);
      obs.observe(titleEl, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    }
    this._c = () => {
      obs?.disconnect();
      stop();
      rtInactive("hideTitleCount");
    };
  },
  cleanup() {
    this._c?.();
    this._c = null;
  },
},
copyTimestampLink: {
  name: "Копировать ссылку с таймкодом",
  group: "Видео",
  init() {
    if (!rtActive("copyTimestampLink")) return;
    const add = () => {
      const bar = document.querySelector("#watch-flexy #actions, ytd-watch-metadata #actions, #actions.ytd-watch-metadata");
      if (!bar || bar.querySelector(".rt-copy-time-btn")) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "rt-copy-time-btn";
      button.textContent = "⏱ Ссылка с таймкодом";
      button.title = "Скопировать ссылку, которая начнётся с текущего момента";
      button.style.cssText = "height:36px;margin:0 8px 0 0;padding:0 14px;border:0;border-radius:18px;background:var(--yt-spec-button-chip-background,#272727);color:var(--yt-spec-text-primary,#f1f1f1);font:500 13px Roboto,Arial,sans-serif;cursor:pointer";
      button.addEventListener("click", async (event) => {
        event.preventDefault(); event.stopPropagation();
        const video = rtVideo();
        const id = rtVid();
        if (!video || !id) return rtToast("Открой видео, чтобы скопировать ссылку");
        const url = new URL(location.href);
        url.searchParams.set("v", id);
        url.searchParams.set("t", `${Math.floor(video.currentTime || 0)}s`);
        try {
          let copied = false;
          try {
            if (navigator.clipboard?.writeText) {
              await navigator.clipboard.writeText(url.href);
              copied = true;
            }
          } catch {}
          if (!copied) {
            const field = document.createElement("textarea");
            field.value = url.href; field.style.cssText = "position:fixed;opacity:0;left:-9999px";
            document.body.append(field); field.select();
            copied = document.execCommand("copy"); field.remove();
          }
          if (!copied) throw new Error("Буфер обмена недоступен");
          rtToast("Ссылка с таймкодом скопирована");
        } catch (error) { rtToast("Не удалось скопировать ссылку: " + (error?.message || "ошибка")); }
      });
      bar.prepend(button);
    };
    const stop = rtObserve(add, 1200);
    this._c = () => { stop(); document.querySelectorAll(".rt-copy-time-btn").forEach((el) => el.remove()); rtInactive("copyTimestampLink"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
pictureInPictureButton: {
  name: "Картинка в картинке",
  group: "Видео",
  init() {
    if (!rtActive("pictureInPictureButton")) return;
    const add = () => {
      const bar = document.querySelector("#watch-flexy #actions, ytd-watch-metadata #actions, #actions.ytd-watch-metadata");
      if (!bar || bar.querySelector(".rt-pip-btn")) return;
      const button = document.createElement("button");
      button.type = "button"; button.className = "rt-pip-btn";
      button.textContent = "▣ Мини-плеер";
      button.title = "Открыть видео в плавающем окне";
      button.style.cssText = "height:36px;margin:0 8px 0 0;padding:0 14px;border:0;border-radius:18px;background:var(--yt-spec-button-chip-background,#272727);color:var(--yt-spec-text-primary,#f1f1f1);font:500 13px Roboto,Arial,sans-serif;cursor:pointer";
      button.addEventListener("click", async (event) => {
        event.preventDefault(); event.stopPropagation();
        const video = rtVideo();
        try {
          if (document.pictureInPictureElement) await document.exitPictureInPicture();
          else if (video?.requestPictureInPicture && document.pictureInPictureEnabled) await video.requestPictureInPicture();
          else throw new Error("Браузер или текущий ролик не поддерживает PiP");
        } catch (error) { rtToast(error?.message || "Не удалось открыть мини-плеер"); }
      });
      bar.prepend(button);
    };
    const stop = rtObserve(add, 1200);
    this._c = () => { stop(); document.querySelectorAll(".rt-pip-btn").forEach((el) => el.remove()); rtInactive("pictureInPictureButton"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
loopVideoButton: {
  name: "Повторять видео",
  group: "Видео",
  init() {
    if (!rtActive("loopVideoButton")) return;
    let enabled = false;
    let boundVideo = null;
    const onEnded = () => {
      if (!enabled) return;
      const video = boundVideo;
      if (!video) return;
      video.currentTime = 0;
      video.play().catch(() => {});
    };
    const add = () => {
      const bar = document.querySelector("#watch-flexy #actions, ytd-watch-metadata #actions, #actions.ytd-watch-metadata");
      if (!bar) return;
      let button = bar.querySelector(".rt-loop-btn");
      if (!button) {
        button = document.createElement("button");
        button.type = "button"; button.className = "rt-loop-btn";
        button.style.cssText = "height:36px;margin:0 8px 0 0;padding:0 14px;border:0;border-radius:18px;background:var(--yt-spec-button-chip-background,#272727);color:var(--yt-spec-text-primary,#f1f1f1);font:500 13px Roboto,Arial,sans-serif;cursor:pointer";
        button.addEventListener("click", (event) => {
          event.preventDefault(); event.stopPropagation(); enabled = !enabled;
          button.textContent = enabled ? "↻ Повтор: вкл." : "↻ Повтор: выкл.";
          button.setAttribute("aria-pressed", String(enabled));
          rtToast(enabled ? "Повтор видео включён" : "Повтор видео выключен");
        });
        bar.prepend(button);
      }
      button.textContent = enabled ? "↻ Повтор: вкл." : "↻ Повтор: выкл.";
      button.setAttribute("aria-pressed", String(enabled));
      const video = rtVideo();
      if (video !== boundVideo) {
        boundVideo?.removeEventListener("ended", onEnded);
        boundVideo = video;
        boundVideo?.addEventListener("ended", onEnded);
      }
    };
    const stop = rtObserve(add, 1200);
    this._c = () => {
      enabled = false; stop(); boundVideo?.removeEventListener("ended", onEnded); boundVideo = null;
      document.querySelectorAll(".rt-loop-btn").forEach((el) => el.remove()); rtInactive("loopVideoButton");
    };
  },
  cleanup() { this._c?.(); this._c = null; },
},
cinemaFocusButton: {
  name: "Режим кино",
  group: "Интерфейс",
  init() {
    if (!rtActive("cinemaFocusButton")) return;
    const style = `.rt-cinema-dimmer{position:fixed;z-index:2147483000;pointer-events:none;border-radius:10px;box-shadow:0 0 0 100vmax rgba(0,0,0,.82)}`;
    d(style, "rt-cinemaFocusButton-style");
    let enabled = false;
    let dimmer = null;
    let observedPlayer = null;
    let updateFrame = 0;
    let playerResizeObserver = null;
    const removeDimmer = () => {
      if (updateFrame) cancelAnimationFrame(updateFrame);
      updateFrame = 0;
      dimmer?.remove();
      dimmer = null;
      observedPlayer = null;
      playerResizeObserver?.disconnect();
    };
    const syncDimmer = () => {
      updateFrame = 0;
      if (!enabled) {
        removeDimmer();
        return;
      }
      const player = document.querySelector("ytd-watch-flexy #movie_player, #movie_player");
      if (!player || !document.body) {
        removeDimmer();
        return;
      }
      if (!dimmer) {
        dimmer = document.createElement("div");
        dimmer.className = "rt-cinema-dimmer";
        dimmer.setAttribute("aria-hidden", "true");
        document.body.append(dimmer);
      }
      if (player !== observedPlayer) {
        playerResizeObserver?.disconnect();
        observedPlayer = player;
        playerResizeObserver?.observe(player);
      }
      const rect = player.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        dimmer.hidden = true;
        return;
      }
      dimmer.hidden = false;
      dimmer.style.left = `${rect.left}px`;
      dimmer.style.top = `${rect.top}px`;
      dimmer.style.width = `${rect.width}px`;
      dimmer.style.height = `${rect.height}px`;
    };
    const scheduleDimmerUpdate = () => {
      if (enabled && !updateFrame) updateFrame = requestAnimationFrame(syncDimmer);
    };
    if (typeof ResizeObserver === "function") {
      playerResizeObserver = new ResizeObserver(scheduleDimmerUpdate);
    }
    window.addEventListener("scroll", scheduleDimmerUpdate, true);
    window.addEventListener("resize", scheduleDimmerUpdate);
    document.addEventListener("fullscreenchange", scheduleDimmerUpdate);
    document.addEventListener("yt-navigate-finish", scheduleDimmerUpdate);
    const add = () => {
      scheduleDimmerUpdate();
      const bar = document.querySelector("#watch-flexy #actions, ytd-watch-metadata #actions, #actions.ytd-watch-metadata");
      if (!bar || bar.querySelector(".rt-cinema-btn")) return;
      const button = document.createElement("button");
      button.type = "button"; button.className = "rt-cinema-btn";
      button.style.cssText = "height:36px;margin:0 8px 0 0;padding:0 14px;border:0;border-radius:18px;background:var(--yt-spec-button-chip-background,#272727);color:var(--yt-spec-text-primary,#f1f1f1);font:500 13px Roboto,Arial,sans-serif;cursor:pointer";
      const update = () => {
        button.textContent = enabled ? "◐ Режим кино: вкл." : "◐ Режим кино";
        button.setAttribute("aria-pressed", String(enabled));
        document.documentElement.classList.toggle("rt-cinema-focus", enabled);
        if (enabled) scheduleDimmerUpdate();
        else removeDimmer();
      };
      button.addEventListener("click", (event) => { event.preventDefault(); event.stopPropagation(); enabled = !enabled; update(); });
      bar.prepend(button); update();
    };
    const stop = rtObserve(add, 1200);
    this._c = () => {
      enabled = false;
      document.documentElement.classList.remove("rt-cinema-focus");
      stop();
      removeDimmer();
      window.removeEventListener("scroll", scheduleDimmerUpdate, true);
      window.removeEventListener("resize", scheduleDimmerUpdate);
      document.removeEventListener("fullscreenchange", scheduleDimmerUpdate);
      document.removeEventListener("yt-navigate-finish", scheduleDimmerUpdate);
      document.getElementById("rt-cinemaFocusButton-style")?.remove();
      document.querySelectorAll(".rt-cinema-btn").forEach((el) => el.remove());
      rtInactive("cinemaFocusButton");
    };
  },
  cleanup() { this._c?.(); this._c = null; },
},
copyVideoTitle: {
  name: "Копировать название видео",
  group: "Видео",
  init() {
    if (!rtActive("copyVideoTitle")) return;
    const add = () => {
      const bar = document.querySelector("#watch-flexy #actions, ytd-watch-metadata #actions, #actions.ytd-watch-metadata");
      if (!bar || bar.querySelector(".rt-copy-title-btn")) return;
      const button = document.createElement("button");
      button.type = "button"; button.className = "rt-copy-title-btn";
      button.textContent = "▣ Название";
      button.title = "Скопировать название текущего видео";
      button.style.cssText = "height:36px;margin:0 8px 0 0;padding:0 14px;border:0;border-radius:18px;background:var(--yt-spec-button-chip-background,#272727);color:var(--yt-spec-text-primary,#f1f1f1);font:500 13px Roboto,Arial,sans-serif;cursor:pointer";
      button.addEventListener("click", async (event) => {
        event.preventDefault(); event.stopPropagation();
        const title = document.querySelector("ytd-watch-metadata h1, h1 yt-formatted-string, #title h1")?.textContent?.trim() || document.title.replace(/\s*-\s*YouTube$/, "").trim();
        if (!title) return rtToast("Название видео не найдено");
        try {
          if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(title);
          else {
            const field = document.createElement("textarea"); field.value = title; field.style.cssText = "position:fixed;opacity:0;left:-9999px";
            document.body.append(field); field.select(); const ok = document.execCommand("copy"); field.remove();
            if (!ok) throw new Error("Буфер обмена недоступен");
          }
          rtToast("Название видео скопировано");
        } catch (error) { rtToast(error?.message || "Не удалось скопировать название"); }
      });
      bar.prepend(button);
    };
    const stop = rtObserve(add, 1200);
    this._c = () => { stop(); document.querySelectorAll(".rt-copy-title-btn").forEach((el) => el.remove()); rtInactive("copyVideoTitle"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
playbackSpeedButton: {
  name: "Кнопка скорости видео",
  group: "Видео",
  init() {
    if (!rtActive("playbackSpeedButton")) return;
    const rates = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
    let boundVideo = null;
    const update = () => {
      const button = document.querySelector(".rt-speed-btn");
      const video = rtVideo();
      if (button && video) {
        button.textContent = `⏩ ${Number(video.playbackRate || 1)}×`;
        button.setAttribute("aria-label", `Скорость воспроизведения ${video.playbackRate}x. Нажмите, чтобы изменить`);
      }
      if (video !== boundVideo) {
        boundVideo?.removeEventListener("ratechange", update);
        boundVideo = video;
        boundVideo?.addEventListener("ratechange", update);
      }
    };
    const add = () => {
      const bar = document.querySelector("#watch-flexy #actions, ytd-watch-metadata #actions, #actions.ytd-watch-metadata");
      if (!bar) return;
      let button = bar.querySelector(".rt-speed-btn");
      if (!button) {
        button = document.createElement("button"); button.type = "button"; button.className = "rt-speed-btn";
        button.style.cssText = "height:36px;margin:0 8px 0 0;padding:0 14px;border:0;border-radius:18px;background:var(--yt-spec-button-chip-background,#272727);color:var(--yt-spec-text-primary,#f1f1f1);font:500 13px Roboto,Arial,sans-serif;cursor:pointer";
        button.addEventListener("click", (event) => {
          event.preventDefault(); event.stopPropagation();
          const video = rtVideo(); if (!video) return;
          const current = Number(video.playbackRate || 1);
          let index = rates.findIndex((rate) => Math.abs(rate - current) < 0.01);
          video.playbackRate = rates[(index + 1 + rates.length) % rates.length];
          update(); rtToast(`Скорость: ${video.playbackRate}×`);
        });
        bar.prepend(button);
      }
      update();
    };
    const stop = rtObserve(add, 1000);
    this._c = () => { stop(); boundVideo?.removeEventListener("ratechange", update); boundVideo = null; document.querySelectorAll(".rt-speed-btn").forEach((el) => el.remove()); rtInactive("playbackSpeedButton"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
rememberVolume: {
  name: "Запоминать громкость",
  group: "Видео",
  init() {
    if (!rtActive("rememberVolume")) return;
    let boundVideo = null;
    let lastId = null;
    const save = () => {
      if (!boundVideo) return;
      try {
        localStorage.setItem("rt-volume-memory", JSON.stringify({ volume: boundVideo.volume, muted: boundVideo.muted }));
      } catch {}
    };
    const apply = (video) => {
      let stored = null;
      try { stored = JSON.parse(localStorage.getItem("rt-volume-memory") || "null"); } catch {}
      if (!stored || !Number.isFinite(Number(stored.volume))) return;
      video.volume = Math.min(1, Math.max(0, Number(stored.volume)));
      video.muted = !!stored.muted;
    };
    const tick = () => {
      const video = rtVideo();
      const id = rtVid();
      if (!video || !id) return;
      if (video !== boundVideo) {
        boundVideo?.removeEventListener("volumechange", save);
        boundVideo = video;
        boundVideo.addEventListener("volumechange", save);
        lastId = null;
      }
      if (id !== lastId) {
        lastId = id;
        apply(video);
      }
    };
    const stop = rtObserve(tick, 1200);
    this._c = () => { stop(); boundVideo?.removeEventListener("volumechange", save); boundVideo = null; rtInactive("rememberVolume"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
compactHeader: {
  name: "Компактная верхняя панель",
  group: "Интерфейс",
  init() {
    if (!rtActive("compactHeader")) return;
    d(`#masthead-container{min-height:52px!important;height:52px!important}ytd-masthead #container{min-height:52px!important;height:52px!important}ytd-masthead #logo{transform:scale(.94);transform-origin:left center}`, "rt-compactHeader-style");
    this._c = () => { document.getElementById("rt-compactHeader-style")?.remove(); rtInactive("compactHeader"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
hideLiveChat: {
  name: "Скрывать чат трансляций",
  group: "Интерфейс",
  init() {
    if (!rtActive("hideLiveChat")) return;
    d(`ytd-watch-flexy #chat-container,ytd-live-chat-frame,ytd-live-chat-renderer,#chat.ytd-watch-flexy{display:none!important}ytd-watch-flexy[has-live-chat] #primary{max-width:100%!important}`, "rt-hideLiveChat-style");
    this._c = () => { document.getElementById("rt-hideLiveChat-style")?.remove(); rtInactive("hideLiveChat"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
disableAutoplay: {
  name: "Отключить автовоспроизведение",
  group: "Видео",
  init() {
    if (!rtActive("disableAutoplay")) return;
    const disable = () => {
      const toggle = document.querySelector(".ytp-autonav-toggle-button");
      if (!toggle) return;
      const checked = toggle.getAttribute("aria-checked");
      if (checked === "true") toggle.click();
    };
    const stop = rtObserve(disable, 1800);
    this._c = () => { stop(); rtInactive("disableAutoplay"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
ambientModeOff: {
  name: "Отключить атмосферный режим",
  group: "Видео",
  init() {
    if (!rtActive("ambientModeOff")) return;
    d(`#cinematics, .ytp-ambient-effect,.ytp-ambient-light{display:none!important}ytd-watch-flexy[theater] #cinematics{display:none!important}`, "rt-ambientModeOff-style");
    this._c = () => { document.getElementById("rt-ambientModeOff-style")?.remove(); rtInactive("ambientModeOff"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},

hideShorts: {
  name: "Скрывать Shorts в ленте",
  group: "Лента",
  init() {
    if (!rtActive("hideShorts")) return;
    document.documentElement.classList.add("rt-hide-shorts");
    const hiddenElements = new Map();
    const hideElement = (element) => {
      if (!hiddenElements.has(element)) {
        hiddenElements.set(element, [
          element.style.getPropertyValue("display"),
          element.style.getPropertyPriority("display"),
        ]);
      }
      element.style.setProperty("display", "none", "important");
    };
    const hideShortsContent = () => {
      for (const link of document.querySelectorAll('a[href*="/shorts"], a[aria-label*="Shorts" i]')) {
        const shelf = link.closest("ytd-reel-shelf-renderer, ytd-rich-section-renderer, ytd-rich-shelf-renderer, ytd-rich-grid-row");
        const navigation = link.closest("ytd-mini-guide-entry-renderer, ytd-guide-entry-renderer");
        const card = link.closest("ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, yt-lockup-view-model");
        hideElement(shelf || navigation || card || link);
      }
      for (const shelf of document.querySelectorAll("ytd-reel-shelf-renderer, ytd-rich-section-renderer, ytd-rich-shelf-renderer")) {
        const title = shelf.querySelector("#title, h2");
        if (title?.textContent.trim().toLowerCase() === "shorts") hideElement(shelf);
      }
      for (const element of hiddenElements.keys()) {
        if (!element.isConnected) hiddenElements.delete(element);
      }
    };
    const stop = rtObserve(hideShortsContent, 1500);
    d(`
      html.rt-hide-shorts ytd-reel-shelf-renderer,
      html.rt-hide-shorts ytd-rich-section-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts ytd-rich-shelf-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts ytd-rich-grid-row:has(a[href*="/shorts"]),
      html.rt-hide-shorts ytd-rich-item-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts ytd-video-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts ytd-grid-video-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts ytd-compact-video-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts yt-lockup-view-model:has(a[href*="/shorts"]),
      html.rt-hide-shorts ytd-guide-entry-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts ytd-mini-guide-entry-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts ytd-guide-entry-renderer:has(a[aria-label*="Shorts" i]),
      html.rt-hide-shorts ytd-mini-guide-entry-renderer:has(a[aria-label*="Shorts" i]) {
        display:none !important;
      }
      html.rt-hide-shorts.rt-studio-layout ytd-reel-shelf-renderer,
      html.rt-hide-shorts.rt-studio-layout ytd-rich-section-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts.rt-studio-layout ytd-rich-shelf-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts.rt-studio-layout ytd-rich-grid-row:has(a[href*="/shorts"]),
      html.rt-hide-shorts.rt-studio-layout ytd-rich-item-renderer:has(a[href*="/shorts"]),
      html.rt-hide-shorts.rt-studio-layout ytd-reel-shelf-renderer #progress-ring,
      html.rt-hide-shorts.rt-studio-layout ytd-reel-shelf-renderer .ytSpecCircleShape {
        display:none !important;
      }
      html.rt-hide-shorts ytd-reel-shelf-renderer #progress-ring,
      html.rt-hide-shorts ytd-reel-shelf-renderer .ytSpecCircleShape,
      html.rt-hide-shorts ytd-rich-section-renderer:has(a[href*="/shorts"]) #progress-ring,
      html.rt-hide-shorts ytd-rich-shelf-renderer:has(a[href*="/shorts"]) #progress-ring {
        display:none !important;
      }
    `, "rt-hideShorts-style");
    this._c = () => {
      stop();
      document.getElementById("rt-hideShorts-style")?.remove();
      for (const [element, [display, priority]] of hiddenElements) {
        if (!element.isConnected) continue;
        if (display) element.style.setProperty("display", display, priority);
        else element.style.removeProperty("display");
      }
      hiddenElements.clear();
      document.documentElement.classList.remove("rt-hide-shorts");
      rtInactive("hideShorts");
    };
  },
  cleanup() { this._c?.(); this._c = null; },
},
roundedThumbnails: {
  name: "Скруглённые превью и карточки",
  group: "Интерфейс",
  init() {
    if (!rtActive("roundedThumbnails")) return;
    d(`ytd-thumbnail,yt-image,yt-image img,ytd-thumbnail img,.ytCoreImageHost,.ytThumbnailViewModelImage,.yt-lockup-view-model__content-image,ytd-rich-item-renderer,ytd-video-renderer,ytd-compact-video-renderer,ytd-grid-video-renderer { border-radius:14px !important; overflow:hidden; } ytd-thumbnail #thumbnail,ytd-thumbnail yt-image,ytd-thumbnail img { border-radius:14px !important; }`, "rt-roundedThumbnails-style");
    this._c = () => { document.getElementById("rt-roundedThumbnails-style")?.remove(); rtInactive("roundedThumbnails"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
hideEndScreenCards: {
  name: "Скрывать конечные подсказки",
  group: "Видео",
  init() {
    if (!rtActive("hideEndScreenCards")) return;
    d(`#movie_player .ytp-endscreen-content,#movie_player .ytp-endscreen-previous,#movie_player .ytp-endscreen-next,#movie_player .ytp-ce-element { display:none !important; }`, "rt-hideEndScreenCards-style");
    this._c = () => { document.getElementById("rt-hideEndScreenCards-style")?.remove(); rtInactive("hideEndScreenCards"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
widePlayer: {
  name: "Широкий видеоплеер",
  group: "Видео",
  init() {
    if (!rtActive("widePlayer")) return;
    d(`
      ytd-watch-flexy[theater] #full-bleed-container,
      ytd-watch-flexy[theater] #player-theater-container,
      ytd-watch-flexy[theater] #player-container-outer {
        width:100% !important; max-width:none !important;
      }
      ytd-watch-flexy[theater] #columns {
        max-width:calc(100vw - 48px) !important;
        width:calc(100vw - 48px) !important;
      }
      ytd-watch-flexy[theater] #primary {
        min-width:0 !important; max-width:none !important; flex:1 1 auto !important;
      }
      @media(max-width:900px){ytd-watch-flexy[theater] #columns{width:100% !important;max-width:100% !important}}
    `, "rt-widePlayer-style");
    this._c = () => { document.getElementById("rt-widePlayer-style")?.remove(); rtInactive("widePlayer"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
hideComments: {
  name: "Скрывать комментарии",
  group: "Видео",
  init() {
    if (!rtActive("hideComments")) return;
    d(`#comments,ytd-comments#comments,#comments-container,ytd-item-section-renderer#sections.ytd-comments {display:none !important}`, "rt-hideComments-style");
    this._c = () => { document.getElementById("rt-hideComments-style")?.remove(); rtInactive("hideComments"); };
  },
  cleanup() { this._c?.(); this._c = null; },
},
backToTop: {
  name: "Кнопка «Наверх»",
  group: "Интерфейс",
  init() {
    if (!rtActive("backToTop")) return;
    d(`
      .rt-back-to-top{position:fixed;right:26px;bottom:28px;z-index:2147483000;width:48px;height:48px;border:1px solid var(--rt-border,#343b49);border-radius:16px;background:var(--rt-surface,#171b24);color:var(--rt-text,#f4f6fb);box-shadow:0 10px 30px rgba(0,0,0,.28);font:700 22px/1 Arial,sans-serif;cursor:pointer;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .18s,transform .18s,visibility .18s,background .18s}
      .rt-back-to-top.is-visible{opacity:1;visibility:visible;transform:translateY(0)}
      .rt-back-to-top:hover{background:var(--rt-accent,#e62117);color:#fff;border-color:transparent}
      @media(max-width:600px){.rt-back-to-top{right:14px;bottom:16px;width:42px;height:42px;border-radius:14px}}
    `, "rt-backToTop-style");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rt-back-to-top";
    button.textContent = "↑";
    button.setAttribute("aria-label", "Прокрутить страницу наверх");
    button.title = "Наверх";
    const update = () => button.classList.toggle("is-visible", window.scrollY > 420 || document.documentElement.scrollTop > 420);
    const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
    button.addEventListener("click", goTop);
    window.addEventListener("scroll", update, { passive: true });
    (document.body || document.documentElement).append(button);
    update();
    this._c = () => {
      window.removeEventListener("scroll", update);
      button.removeEventListener("click", goTop);
      button.remove();
      document.getElementById("rt-backToTop-style")?.remove();
      rtInactive("backToTop");
    };
  },
  cleanup() { this._c?.(); this._c = null; },
},
classicYouTube: {
  name: "Классический YouTube",
  group: "Интерфейс",
  init() {
    if (!rtActive("classicYouTube")) return;
    const snapshotKey = "rt-classic-appearance-snapshot";
    let snapshot = null;
    try { snapshot = JSON.parse(localStorage.getItem(snapshotKey) || "null"); } catch {}
    if (!snapshot || typeof snapshot !== "object") {
      snapshot = Object.fromEntries(CLASSIC_VISUAL_KEYS.map((key) => [key, !!n[key]?.enabled]));
      try { localStorage.setItem(snapshotKey, JSON.stringify(snapshot)); } catch {}
    }
    document.documentElement.classList.add("rt-classic-youtube");
    for (const key of CLASSIC_VISUAL_KEYS) {
      if (!a[key] || !n[key]) continue;
      n[key].enabled = false;
      p(key);
    }
    d(`html.rt-classic-youtube{--rt-classic-active:1}html.rt-classic-youtube ytd-rich-grid-renderer{--rt-studio-layout:initial}`, "rt-classicYouTube-style");
    saveSettings();
    this._c = () => {
      document.documentElement.classList.remove("rt-classic-youtube");
      document.getElementById("rt-classicYouTube-style")?.remove();
      let restore = snapshot && typeof snapshot === "object" ? snapshot : {};
      try {
        const storedSnapshot = JSON.parse(localStorage.getItem(snapshotKey) || "null");
        if (storedSnapshot && typeof storedSnapshot === "object") restore = storedSnapshot;
      } catch {}
      for (const key of CLASSIC_VISUAL_KEYS) {
        if (!a[key] || !n[key]) continue;
        n[key].enabled = !!restore[key];
        featureRuntimeStatus[key] = null;
        p(key);
      }
      try { localStorage.removeItem(snapshotKey); } catch {}
      saveSettings();
      rtInactive("classicYouTube");
    };
  },
  cleanup() { this._c?.(); this._c = null; },
}
};

// Дополнительные модули 7.1: каждый имеет отдельный запуск и очистку.
Object.assign(a, {
  hideMerchShelves: {
    name: "Скрывать товары и мерч",
    group: "Лента",
    init() {
      if (!rtActive("hideMerchShelves")) return;
      d(`ytd-merch-shelf-renderer,ytd-product-shelf-renderer,ytd-shopping-shelf-renderer,ytd-rich-section-renderer:has(ytd-merch-shelf-renderer){display:none!important}`, "rt-hideMerchShelves");
      this._c = () => { document.getElementById("rt-hideMerchShelves")?.remove(); rtInactive("hideMerchShelves"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  hideMixes: {
    name: "Скрывать миксы и радиостанции",
    group: "Лента",
    init() {
      if (!rtActive("hideMixes")) return;
      d(`ytd-radio-renderer,ytd-compact-radio-renderer,ytd-rich-shelf-renderer:has(a[href*="list=RD"]),ytd-rich-item-renderer:has(a[href*="list=RD"]),ytd-video-renderer:has(a[href*="list=RD"]){display:none!important}`, "rt-hideMixes");
      this._c = () => { document.getElementById("rt-hideMixes")?.remove(); rtInactive("hideMixes"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  hideCommunityPosts: {
    name: "Скрывать записи сообществ",
    group: "Лента",
    init() {
      if (!rtActive("hideCommunityPosts")) return;
      d(`ytd-backstage-post-thread-renderer,ytd-post-renderer,ytd-rich-item-renderer:has(ytd-backstage-post-thread-renderer){display:none!important}`, "rt-hideCommunityPosts");
      this._c = () => { document.getElementById("rt-hideCommunityPosts")?.remove(); rtInactive("hideCommunityPosts"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  hideVideoBadges: {
    name: "Скрывать значки на превью",
    group: "Лента",
    init() {
      if (!rtActive("hideVideoBadges")) return;
      d(`ytd-thumbnail-overlay-now-playing-renderer .badge-shape-wiz__text,.yt-badge-shape--thumbnail,.yt-badge-shape-wiz--thumbnail,.yt-badge-shape--live,.yt-badge-shape-wiz--live{display:none!important}`, "rt-hideVideoBadges");
      this._c = () => { document.getElementById("rt-hideVideoBadges")?.remove(); rtInactive("hideVideoBadges"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  hideMetadataLine: {
    name: "Скрывать просмотры и даты в ленте",
    group: "Лента",
    init() {
      if (!rtActive("hideMetadataLine")) return;
      d(`ytd-rich-grid-media #metadata-line,ytd-video-meta-block #metadata-line,.yt-content-metadata-view-model__metadata-row,ytd-compact-video-renderer #metadata-line{display:none!important}`, "rt-hideMetadataLine");
      this._c = () => { document.getElementById("rt-hideMetadataLine")?.remove(); rtInactive("hideMetadataLine"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  hideRelatedVideos: {
    name: "Скрывать рекомендации рядом с плеером",
    group: "Видео",
    init() {
      if (!rtActive("hideRelatedVideos")) return;
      d(`ytd-watch-flexy #secondary,ytd-watch-flexy #related,ytd-watch-next-secondary-results-renderer{display:none!important}ytd-watch-flexy #primary{max-width:100%!important}`, "rt-hideRelatedVideos");
      this._c = () => { document.getElementById("rt-hideRelatedVideos")?.remove(); rtInactive("hideRelatedVideos"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  hidePlaylistPanel: {
    name: "Скрывать панель плейлиста",
    group: "Видео",
    init() {
      if (!rtActive("hidePlaylistPanel")) return;
      d(`ytd-watch-flexy ytd-playlist-panel-renderer,ytd-watch-flexy #playlist.ytd-watch-flexy{display:none!important}`, "rt-hidePlaylistPanel");
      this._c = () => { document.getElementById("rt-hidePlaylistPanel")?.remove(); rtInactive("hidePlaylistPanel"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  autoTheaterMode: {
    name: "Автоматический режим кинотеатра",
    group: "Видео",
    init() {
      if (!rtActive("autoTheaterMode")) return;
      let lastHandledId = "";
      const apply = () => {
        const id = rtVid();
        if (!id || location.pathname !== "/watch" || id === lastHandledId) return;
        const flexy = document.querySelector("ytd-watch-flexy");
        if (!flexy) return;
        if (flexy.hasAttribute("theater")) { lastHandledId = id; return; }
        const button = rtPlayer()?.querySelector(".ytp-size-button");
        if (button) { button.click(); lastHandledId = id; }
      };
      const stop = rtObserve(apply, 1100);
      this._c = () => { stop(); rtInactive("autoTheaterMode"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  pauseWhenTabHidden: {
    name: "Ставить видео на паузу при смене вкладки",
    group: "Видео",
    init() {
      if (!rtActive("pauseWhenTabHidden")) return;
      const onVisibility = () => {
        if (document.visibilityState !== "hidden") return;
        const video = rtVideo();
        if (video && !video.paused) video.pause();
      };
      document.addEventListener("visibilitychange", onVisibility);
      this._c = () => { document.removeEventListener("visibilitychange", onVisibility); rtInactive("pauseWhenTabHidden"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  keyboardSeekShortcuts: {
    name: "Дополнительные клавиши перемотки",
    group: "Видео",
    init() {
      if (!rtActive("keyboardSeekShortcuts")) return;
      const onKey = (event) => {
        if (!event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
        const el = event.target;
        if (el?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName || "")) return;
        const key = String(event.key || "").toLowerCase();
        if (key !== "j" && key !== "l") return;
        const video = rtVideo();
        if (!video || !Number.isFinite(video.duration)) return;
        const delta = event.shiftKey ? 30 : 10;
        video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + (key === "l" ? delta : -delta)));
        event.preventDefault(); event.stopPropagation();
        rtHud((key === "l" ? "+" : "−") + delta + " сек.");
      };
      document.addEventListener("keydown", onKey, true);
      this._c = () => { document.removeEventListener("keydown", onKey, true); rtInactive("keyboardSeekShortcuts"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  keyboardVolumeShortcuts: {
    name: "Громкость клавишами Alt + ↑/↓",
    group: "Видео",
    init() {
      if (!rtActive("keyboardVolumeShortcuts")) return;
      const onKey = (event) => {
        if (!event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
        const el = event.target;
        if (el?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName || "")) return;
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        const video = rtVideo();
        if (!video) return;
        video.muted = false;
        video.volume = Math.max(0, Math.min(1, video.volume + (event.key === "ArrowUp" ? 0.05 : -0.05)));
        event.preventDefault(); event.stopPropagation();
        rtHud("Громкость " + Math.round(video.volume * 100) + "%");
      };
      document.addEventListener("keydown", onKey, true);
      this._c = () => { document.removeEventListener("keydown", onKey, true); rtInactive("keyboardVolumeShortcuts"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  autoExpandDescription: {
    name: "Автоматически раскрывать описание видео",
    group: "Видео",
    init() {
      if (!rtActive("autoExpandDescription")) return;
      const expand = () => {
        if (location.pathname !== "/watch") return;
        const button = document.querySelector("ytd-text-inline-expander #expand, #description-inline-expander #expand, ytd-watch-metadata #expand");
        if (button && button.getAttribute("aria-expanded") !== "true" && !button.disabled) button.click();
      };
      const stop = rtObserve(expand, 1400);
      this._c = () => { stop(); rtInactive("autoExpandDescription"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
copyChannelLink: {
  name: "Кнопка копирования ссылки на канал",
  group: "Удобство",
  init() {
    if (!rtActive("copyChannelLink")) return;
    d(`.rt-subscribe-share{display:inline-flex!important;align-items:stretch!important;align-self:center!important;vertical-align:middle;max-width:100%;min-width:0;border-radius:999px;overflow:hidden}.rt-subscribe-share .rt-copy-channel-link{display:inline-flex;align-items:center;justify-content:center;min-height:36px;margin:0;padding:0 14px;border:0;border-right:1px solid rgba(255,255,255,.55);border-radius:0;background:var(--rt-accent,var(--yt-spec-call-to-action,#3ea6ff));color:var(--rt-accent-text,#fff);font:500 14px Roboto,Arial,sans-serif;cursor:pointer;white-space:nowrap;box-sizing:border-box}.rt-subscribe-share #subscribe-button{display:flex!important;align-items:stretch!important;margin:0!important;border-radius:0!important;overflow:hidden}.rt-subscribe-share #subscribe-button button,.rt-subscribe-share #subscribe-button yt-button-shape button,.rt-subscribe-share #subscribe-button tp-yt-paper-button{height:auto!important;margin:0!important;border-radius:0!important}.rt-subscribe-share .rt-copy-channel-link:hover{filter:brightness(1.08)}`, "rt-copyChannelLink-style");
    const add = () => {
      const anchor = document.querySelector("ytd-video-owner-renderer #channel-name a, #owner #channel-name a, ytd-watch-metadata #owner a[href^='/@'], ytd-watch-metadata #owner a[href^='/channel/']");
      const subscribe = document.querySelector("ytd-video-owner-renderer #subscribe-button, ytd-watch-metadata #subscribe-button, #owner #subscribe-button");
      if (!anchor || !subscribe?.parentElement) return;
      const channelUrl = new URL(anchor.getAttribute("href"), location.origin).href;
      const existingGroup = subscribe.closest(".rt-subscribe-share");
      if (existingGroup) {
        const existingButton = existingGroup.querySelector(".rt-copy-channel-link");
        if (existingButton) existingButton.dataset.copyUrl = channelUrl;
        return;
      }
      const group = document.createElement("div");
      group.className = "rt-subscribe-share";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "rt-copy-channel-link";
      button.textContent = "Поделиться";
      button.title = "Скопировать ссылку на канал";
      button.dataset.copyUrl = channelUrl;
      subscribe.before(group);
      group.append(button, subscribe);
    };
    const onClick = async (event) => {
      const btn = event.target.closest?.(".rt-copy-channel-link");
      if (!btn) return;
      try { await rtCopyText(btn.dataset.copyUrl || location.origin); rtToast("Ссылка на канал скопирована"); }
      catch { rtToast("Не удалось скопировать ссылку"); }
    };
    const stop = rtObserve(add, 1200);
    document.addEventListener("click", onClick);
    this._c = () => {
      stop();
      document.removeEventListener("click", onClick);
      document.querySelectorAll(".rt-subscribe-share").forEach((group) => {
        const subscribe = group.querySelector("#subscribe-button");
        if (subscribe) group.before(subscribe);
        group.remove();
      });
      document.getElementById("rt-copyChannelLink-style")?.remove();
      rtInactive("copyChannelLink");
    };
  },
  cleanup() { this._c?.(); this._c = null; },
},
  copyVideoId: {
    name: "Кнопка копирования ID ролика",
    group: "Удобство",
    init() {
      if (!rtActive("copyVideoId")) return;
      d(`.rt-copy-video-id{margin:0 7px 0 0;padding:7px 11px;border:1px solid var(--rt-border,#3a3a46);border-radius:18px;background:var(--rt-chip,#272727);color:var(--rt-text,#eee);font:500 12px Roboto,Arial,sans-serif;cursor:pointer}.rt-copy-video-id:hover{border-color:var(--rt-accent,#ff0033);color:var(--rt-accent,#ff0033)}`, "rt-copyVideoId-style");
      const add = () => {
        const id = rtVid();
        if (!id || location.pathname !== "/watch") return;
        const host = document.querySelector("#top-level-buttons-computed, ytd-watch-metadata #actions, #actions.ytd-watch-metadata");
        if (!host || host.querySelector(".rt-copy-video-id")) return;
        const button = document.createElement("button");
        button.type = "button"; button.className = "rt-copy-video-id"; button.textContent = "ID видео"; button.dataset.videoId = id;
        host.prepend(button);
      };
      const onClick = async (event) => {
        const button = event.target.closest?.(".rt-copy-video-id");
        if (!button) return;
        try { await rtCopyText(button.dataset.videoId || rtVid() || ""); rtToast("ID видео скопирован"); }
        catch { rtToast("Не удалось скопировать ID"); }
      };
      const stop = rtObserve(add, 1200);
      document.addEventListener("click", onClick);
      this._c = () => { stop(); document.removeEventListener("click", onClick); document.querySelectorAll(".rt-copy-video-id").forEach((el) => el.remove()); document.getElementById("rt-copyVideoId-style")?.remove(); rtInactive("copyVideoId"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  focusMode: {
    name: "Режим концентрации",
    group: "Интерфейс",
    init() {
      if (!rtActive("focusMode")) return;
      document.documentElement.classList.add("rt-focus-mode");
      d(`html.rt-focus-mode #guide-content,html.rt-focus-mode ytd-mini-guide-renderer{display:none!important}html.rt-focus-mode ytd-watch-flexy #secondary{display:none!important}html.rt-focus-mode ytd-watch-flexy #primary{width:100%!important;max-width:none!important}html.rt-focus-mode ytd-browse #primary{max-width:none!important}`, "rt-focusMode-style");
      this._c = () => { document.documentElement.classList.remove("rt-focus-mode"); document.getElementById("rt-focusMode-style")?.remove(); rtInactive("focusMode"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  filterRecommendations: {
    name: "Фильтр рекомендаций",
    group: "Лента",
    init() {
      if (!rtActive("filterRecommendations")) return;
      const readList = () => {
        try {
          const value = JSON.parse(localStorage.getItem("rt-blocked-channels") || "[]");
          return Array.isArray(value) ? value.filter((item) => item && typeof item.url === "string") : [];
        } catch { return []; }
      };
      const readLimits = () => {
        try {
          const value = JSON.parse(localStorage.getItem("rt-recommendation-limits") || "{}");
          return { min: Math.max(0, Number(value.min) || 0), max: Math.max(0, Number(value.max) || 0) };
        } catch { return { min: 0, max: 0 }; }
      };
      const durationSeconds = (card) => {
        const label = card.querySelector("ytd-thumbnail-overlay-time-status-renderer #text, ytd-thumbnail-overlay-time-status-renderer, .yt-badge-shape__text");
        const parts = (label?.textContent || "").trim().split(":").map(Number);
        if (!parts.length || parts.some((part) => !Number.isFinite(part))) return 0;
        return parts.reduce((total, part) => total * 60 + part, 0);
      };
      d(".rt-recommendation-filtered{display:none!important}.rt-block-channel{margin-left:6px;padding:2px 6px;border:1px solid #d66;border-radius:8px;background:#fff0f1;color:#a21d36;font:600 10px sans-serif;cursor:pointer}", "rt-filterRecommendations-style");
      const apply = () => {
        const blocked = new Set(readList().map((item) => item.url));
        const limits = readLimits();
        document.querySelectorAll("ytd-rich-item-renderer,ytd-video-renderer,ytd-grid-video-renderer,ytd-compact-video-renderer").forEach((card) => {
          const channel = card.querySelector("ytd-channel-name a[href],#channel-name a[href],a.yt-simple-endpoint[href^='/@'],a.yt-simple-endpoint[href^='/channel/']");
          let channelUrl = "";
          try { channelUrl = channel ? new URL(channel.getAttribute("href"), location.origin).pathname.toLowerCase() : ""; } catch {}
          const duration = durationSeconds(card);
          const hidden = (channelUrl && blocked.has(channelUrl)) ||
            (duration > 0 && ((limits.min > 0 && duration < limits.min * 60) || (limits.max > 0 && duration > limits.max * 60)));
          card.classList.toggle("rt-recommendation-filtered", !!hidden);
          if (channel && channelUrl) {
            let button = card.querySelector(".rt-block-channel");
            if (!button) {
              button = document.createElement("button");
              button.type = "button";
              button.className = "rt-block-channel";
              button.textContent = "Скрыть";
              button.title = "Скрыть рекомендации этого канала";
              channel.after(button);
            }
            button.dataset.channelUrl = channelUrl;
            button.dataset.channelName = (channel.textContent || "").trim();
          }
        });
      };
      const onClick = (event) => {
        const button = event.target.closest?.(".rt-block-channel");
        if (!button) return;
        event.preventDefault();
        event.stopPropagation();
        const url = button.dataset.channelUrl;
        if (!url) return;
        const list = readList();
        if (!list.some((item) => item.url === url)) {
          list.push({ url, name: button.dataset.channelName || url });
          localStorage.setItem("rt-blocked-channels", JSON.stringify(list.slice(-200)));
        }
        apply();
        refreshLibraryPanels();
        rtToast("Канал добавлен в фильтр");
      };
      const stop = rtObserve(apply, 1800);
      document.addEventListener("click", onClick, true);
      this._c = () => {
        stop();
        document.removeEventListener("click", onClick, true);
        document.querySelectorAll(".rt-recommendation-filtered").forEach((card) => card.classList.remove("rt-recommendation-filtered"));
        document.querySelectorAll(".rt-block-channel").forEach((button) => button.remove());
        document.getElementById("rt-filterRecommendations-style")?.remove();
        rtInactive("filterRecommendations");
      };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  watchLaterTags: {
    name: "Список «Посмотреть позже» с метками",
    group: "Удобство",
    init() {
      if (!rtActive("watchLaterTags")) return;
      const readItems = () => {
        try {
          const value = JSON.parse(localStorage.getItem("rt-watch-later") || "[]");
          return Array.isArray(value) ? value.filter((item) => item && /^[\w-]{11}$/.test(item.id)) : [];
        } catch { return []; }
      };
      const saveCurrent = () => {
        const id = rtVid();
        if (!id || location.pathname !== "/watch") return rtToast("Открой видео, чтобы добавить его в список");
        const tag = prompt("Метка для видео (можно оставить пустой):", "");
        if (tag === null) return;
        const title = document.querySelector("h1.ytd-watch-metadata, h1 yt-formatted-string")?.textContent?.trim() || id;
        const items = readItems().filter((item) => item.id !== id);
        items.unshift({ id, title, tag: tag.trim().slice(0, 40) });
        localStorage.setItem("rt-watch-later", JSON.stringify(items.slice(0, 200)));
        refreshLibraryPanels();
        rtToast("Видео добавлено в список");
      };
      const addButton = () => {
        const id = rtVid();
        const host = document.querySelector("#top-level-buttons-computed,ytd-watch-metadata #actions,#actions.ytd-watch-metadata");
        if (!id || location.pathname !== "/watch" || !host || host.querySelector(".rt-watch-later-button")) return;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "rt-watch-later-button rt-library-action";
        button.textContent = "＋ В список";
        button.title = "Добавить видео в «Посмотреть позже»";
        host.prepend(button);
      };
      d(".rt-library-action{height:36px;margin:0 7px 0 0;padding:0 12px;border:1px solid var(--yt-spec-10-percent-layer,#444);border-radius:18px;background:var(--yt-spec-button-chip-background,#272727);color:var(--yt-spec-text-primary,#f1f1f1);font:600 12px Roboto,Arial,sans-serif;cursor:pointer;white-space:nowrap}.rt-library-action:hover{border-color:var(--yt-spec-call-to-action,#3ea6ff)}", "rt-watchLaterTags-style");
      const onClick = (event) => {
        if (!event.target.closest?.(".rt-watch-later-button")) return;
        event.preventDefault();
        event.stopPropagation();
        saveCurrent();
      };
      const stop = rtObserve(addButton, 1400);
      document.addEventListener("click", onClick, true);
      this._c = () => {
        stop();
        document.removeEventListener("click", onClick, true);
        document.querySelectorAll(".rt-watch-later-button").forEach((button) => button.remove());
        document.getElementById("rt-watchLaterTags-style")?.remove();
        rtInactive("watchLaterTags");
      };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  bookmarkMoments: {
    name: "Закладки внутри видео",
    group: "Видео",
    init() {
      if (!rtActive("bookmarkMoments")) return;
      const readItems = () => {
        try {
          const value = JSON.parse(localStorage.getItem("rt-video-bookmarks") || "[]");
          return Array.isArray(value) ? value.filter((item) => item && /^[\w-]{11}$/.test(item.id) && Number.isFinite(Number(item.time))) : [];
        } catch { return []; }
      };
      const addBookmark = () => {
        const id = rtVid();
        const video = rtVideo();
        if (!id || !video || location.pathname !== "/watch") return rtToast("Открой видео, чтобы добавить закладку");
        const note = prompt("Название закладки (необязательно):", "");
        if (note === null) return;
        const title = document.querySelector("h1.ytd-watch-metadata, h1 yt-formatted-string")?.textContent?.trim() || id;
        const items = readItems();
        items.unshift({ id, title, note: note.trim().slice(0, 80), time: Math.floor(video.currentTime), addedAt: Date.now() });
        localStorage.setItem("rt-video-bookmarks", JSON.stringify(items.slice(0, 300)));
        refreshLibraryPanels();
        rtToast("Закладка сохранена на " + rtFmtTime(video.currentTime));
      };
      const addButton = () => {
        const id = rtVid();
        const host = document.querySelector("#top-level-buttons-computed,ytd-watch-metadata #actions,#actions.ytd-watch-metadata");
        if (!id || location.pathname !== "/watch" || !host || host.querySelector(".rt-video-bookmark-button")) return;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "rt-video-bookmark-button rt-library-action";
        button.textContent = "◆ Закладка";
        button.title = "Сохранить текущий момент видео";
        host.prepend(button);
      };
      d(".rt-library-action{height:36px;margin:0 7px 0 0;padding:0 12px;border:1px solid var(--yt-spec-10-percent-layer,#444);border-radius:18px;background:var(--yt-spec-button-chip-background,#272727);color:var(--yt-spec-text-primary,#f1f1f1);font:600 12px Roboto,Arial,sans-serif;cursor:pointer;white-space:nowrap}.rt-library-action:hover{border-color:var(--yt-spec-call-to-action,#3ea6ff)}", "rt-bookmarkMoments-style");
      const onClick = (event) => {
        if (!event.target.closest?.(".rt-video-bookmark-button")) return;
        event.preventDefault();
        event.stopPropagation();
        addBookmark();
      };
      const stop = rtObserve(addButton, 1400);
      document.addEventListener("click", onClick, true);
      this._c = () => {
        stop();
        document.removeEventListener("click", onClick, true);
        document.querySelectorAll(".rt-video-bookmark-button").forEach((button) => button.remove());
        document.getElementById("rt-bookmarkMoments-style")?.remove();
        rtInactive("bookmarkMoments");
      };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  subtitleStyle: {
    name: "Настраиваемые субтитры",
    group: "Видео",
    init() {
      if (!rtActive("subtitleStyle")) return;
      let settings = { size: 125, opacity: 70 };
      try {
        const saved = JSON.parse(localStorage.getItem("rt-subtitle-style") || "{}");
        const size = Number(saved.size);
        const opacity = Number(saved.opacity);
        if (Number.isFinite(size)) settings.size = Math.min(200, Math.max(100, size));
        if (Number.isFinite(opacity)) settings.opacity = Math.min(100, Math.max(0, opacity));
      } catch {}
      d(`.ytp-caption-segment{font-size:${settings.size}% !important;background:rgba(0,0,0,${settings.opacity / 100}) !important}`, "rt-subtitleStyle");
      this._c = () => { document.getElementById("rt-subtitleStyle")?.remove(); rtInactive("subtitleStyle"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  hideWatchedVideos: {
    name: "Скрывать полностью просмотренные видео",
    group: "Лента",
    init() {
      if (!rtActive("hideWatchedVideos")) return;
      const readWatched = () => {
        try {
          const value = JSON.parse(localStorage.getItem("rt-completed-videos") || "{}");
          return value && typeof value === "object" && !Array.isArray(value) ? value : {};
        } catch { return {}; }
      };
      const saveWatched = (id) => {
        const watched = readWatched();
        watched[id] = Date.now();
        const entries = Object.entries(watched).sort((left, right) => right[1] - left[1]).slice(0, 1000);
        localStorage.setItem("rt-completed-videos", JSON.stringify(Object.fromEntries(entries)));
      };
      const onProgress = () => {
        const video = rtVideo();
        const id = rtVid();
        if (id && video?.duration > 0 && video.currentTime / video.duration >= 0.95) saveWatched(id);
      };
      const apply = () => {
        const watched = readWatched();
        document.querySelectorAll("ytd-rich-item-renderer,ytd-video-renderer,ytd-grid-video-renderer,ytd-compact-video-renderer").forEach((card) => {
          const id = card.querySelector("a[href*='/watch?v=']")?.getAttribute("href")?.match(/[?&]v=([\w-]{11})/)?.[1];
          if (!id) return;
          const bar = card.querySelector("ytd-thumbnail-overlay-progress-bar-renderer #progress,#progress.ytd-thumbnail-overlay-progress-bar-renderer");
          const progress = Number.parseFloat(bar?.style.width || "0");
          const hidden = !!watched[id] || progress >= 95;
          card.classList.toggle("rt-hide-completed", hidden);
        });
      };
      d(".rt-hide-completed{display:none!important}", "rt-hideWatchedVideos");
      let boundVideo = rtVideo();
      boundVideo?.addEventListener("timeupdate", onProgress);
      boundVideo?.addEventListener("ended", onProgress);
      const stop = rtObserve(() => {
        const current = rtVideo();
        if (current && current !== boundVideo) {
          boundVideo?.removeEventListener("timeupdate", onProgress);
          boundVideo?.removeEventListener("ended", onProgress);
          boundVideo = current;
          current.addEventListener("timeupdate", onProgress);
          current.addEventListener("ended", onProgress);
        }
        onProgress();
        apply();
      }, 1800);
      this._c = () => {
        stop();
        boundVideo?.removeEventListener("timeupdate", onProgress);
        boundVideo?.removeEventListener("ended", onProgress);
        document.querySelectorAll(".rt-hide-completed").forEach((card) => card.classList.remove("rt-hide-completed"));
        document.getElementById("rt-hideWatchedVideos")?.remove();
        rtInactive("hideWatchedVideos");
      };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  watchTimeStats: {
    name: "Статистика времени просмотра",
    group: "Удобство",
    init() {
      if (!rtActive("watchTimeStats")) return;
      const todayKey = () => {
        const date = new Date();
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      };
      const readStats = () => {
        try { return JSON.parse(localStorage.getItem("rt-watch-time-stats") || "{}"); } catch { return {}; }
      };
      let lastTick = Date.now();
      const tick = () => {
        const now = Date.now();
        const elapsed = Math.min(8, Math.max(0, (now - lastTick) / 1000));
        lastTick = now;
        const video = rtVideo();
        if (!video || video.paused || video.ended || document.visibilityState !== "visible" || elapsed < 1) return;
        const stats = readStats();
        stats[todayKey()] = (Number(stats[todayKey()]) || 0) + elapsed;
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - 30);
        const cutoffKey = `${cutoff.getFullYear()}-${String(cutoff.getMonth() + 1).padStart(2, "0")}-${String(cutoff.getDate()).padStart(2, "0")}`;
        for (const key of Object.keys(stats)) if (key < cutoffKey) delete stats[key];
        localStorage.setItem("rt-watch-time-stats", JSON.stringify(stats));
        refreshWatchStatsPanel();
      };
      const timer = setInterval(tick, 5000);
      this._c = () => { clearInterval(timer); rtInactive("watchTimeStats"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  keywordFilter: {
    name: "Фильтр по словам",
    group: "Лента",
    init() {
      if (!rtActive("keywordFilter")) return;
      const readTerms = () => {
        try {
          const value = JSON.parse(localStorage.getItem("rt-keyword-filter") || "[]");
          return Array.isArray(value) ? value.filter((term) => typeof term === "string" && term.trim()).map((term) => term.trim().toLocaleLowerCase("ru")) : [];
        } catch { return []; }
      };
      d(".rt-keyword-filtered{display:none!important}", "rt-keywordFilter-style");
      const apply = () => {
        const terms = readTerms();
        document.querySelectorAll("ytd-rich-item-renderer,ytd-video-renderer,ytd-grid-video-renderer,ytd-compact-video-renderer").forEach((card) => {
          const title = card.querySelector("#video-title, a#video-title-link, h3 a, .yt-lockup-metadata-view-model__title")?.textContent?.trim().toLocaleLowerCase("ru") || "";
          card.classList.toggle("rt-keyword-filtered", terms.some((term) => title.includes(term)));
        });
      };
      const stop = rtObserve(apply, 1800);
      this._c = () => {
        stop();
        document.querySelectorAll(".rt-keyword-filtered").forEach((card) => card.classList.remove("rt-keyword-filtered"));
        document.getElementById("rt-keywordFilter-style")?.remove();
        rtInactive("keywordFilter");
      };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  hideLivePremieres: {
    name: "Скрывать эфиры и премьеры",
    group: "Лента",
    init() {
      if (!rtActive("hideLivePremieres")) return;
      d(".rt-hide-live-premiere{display:none!important}", "rt-hideLivePremieres-style");
      const apply = () => {
        document.querySelectorAll("ytd-rich-item-renderer,ytd-video-renderer,ytd-grid-video-renderer,ytd-compact-video-renderer").forEach((card) => {
          const badges = [...card.querySelectorAll("ytd-badge-supported-renderer,.yt-badge-shape__text,yt-badge-shape,ytd-thumbnail-overlay-time-status-renderer")]
            .map((badge) => `${badge.textContent || ""} ${badge.getAttribute("aria-label") || ""}`.toLocaleUpperCase("ru"))
            .join(" ");
          const hide = /(?:^|[^A-ZА-ЯЁ])(?:LIVE|В ЭФИРЕ|ПРЯМОЙ ЭФИР|ПРЕМЬЕРА|PREMIERE|ЗАПЛАНИРОВАНО|UPCOMING)(?:$|[^A-ZА-ЯЁ])/.test(badges);
          card.classList.toggle("rt-hide-live-premiere", hide);
        });
      };
      const stop = rtObserve(apply, 1800);
      this._c = () => {
        stop();
        document.querySelectorAll(".rt-hide-live-premiere").forEach((card) => card.classList.remove("rt-hide-live-premiere"));
        document.getElementById("rt-hideLivePremieres-style")?.remove();
        rtInactive("hideLivePremieres");
      };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  channelPlaybackProfiles: {
    name: "Громкость и скорость по каналу",
    group: "Видео",
    init() {
      if (!rtActive("channelPlaybackProfiles")) return;
      const readProfiles = () => {
        try {
          const value = JSON.parse(localStorage.getItem("rt-channel-playback-profiles") || "[]");
          return Array.isArray(value) ? value.filter((item) =>
            item && typeof item.path === "string" &&
            Number.isFinite(Number(item.volume)) && Number(item.volume) >= 0 && Number(item.volume) <= 100 &&
            Number.isFinite(Number(item.speed)) && Number(item.speed) >= 0.25 && Number(item.speed) <= 2
          ) : [];
        } catch { return []; }
      };
      let lastVideo = null;
      let lastId = "";
      let lastPath = "";
      const apply = () => {
        if (location.pathname !== "/watch") return;
        const video = rtVideo();
        const id = rtVid();
        const owner = document.querySelector("ytd-video-owner-renderer #channel-name a[href],ytd-watch-metadata #owner #channel-name a[href],#owner a[href^='/@'],#owner a[href^='/channel/']");
        if (!video || !id || !owner) return;
        let path = "";
        try { path = new URL(owner.getAttribute("href"), location.origin).pathname.toLocaleLowerCase("en"); } catch {}
        if (!path || (video === lastVideo && id === lastId && path === lastPath)) return;
        lastVideo = video;
        lastId = id;
        lastPath = path;
        const profile = readProfiles().find((item) => item.path.toLocaleLowerCase("en") === path);
        if (!profile) return;
        video.volume = Math.min(100, Math.max(0, Number(profile.volume))) / 100;
        video.playbackRate = Math.min(2, Math.max(0.25, Number(profile.speed)));
        rtHud(`${Math.round(video.volume * 100)}% · ${video.playbackRate}×`);
      };
      const stop = rtObserve(apply, 1200);
      this._c = () => { stop(); rtInactive("channelPlaybackProfiles"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  playerStats: {
    name: "Статистика видеоплеера",
    group: "Видео",
    init() {
      if (!rtActive("playerStats")) return;
      d(".rt-player-stats{position:absolute;z-index:60;top:12px;right:12px;max-width:90%;padding:7px 10px;border:1px solid rgba(255,255,255,.2);border-radius:8px;background:rgba(0,0,0,.72);color:#fff;font:600 12px/1.4 Arial,sans-serif;pointer-events:none;text-shadow:0 1px 2px #000}", "rt-playerStats-style");
      let previousFrames = null;
      let previousTime = 0;
      let previousVideo = null;
      let fpsWarned = false;
      let bufferWarned = false;
      const positionedPlayers = new Map();
      const update = () => {
        const player = rtPlayer();
        const video = rtVideo();
        if (!player || !video) return;
        if (video !== previousVideo) {
          previousVideo = video;
          previousFrames = null;
          previousTime = 0;
        }
        let panel = player.querySelector(".rt-player-stats");
        if (!panel) {
          if (getComputedStyle(player).position === "static" && !positionedPlayers.has(player)) {
            positionedPlayers.set(player, player.style.position);
            player.style.position = "relative";
          }
          panel = document.createElement("div");
          panel.className = "rt-player-stats";
          panel.setAttribute("aria-live", "polite");
          player.append(panel);
        }
        let fpsText = "— FPS";
        let dropped = "—";
        if (typeof video.getVideoPlaybackQuality === "function") {
          try {
            const quality = video.getVideoPlaybackQuality();
            dropped = String(quality.droppedVideoFrames);
            const now = performance.now();
            if (previousFrames !== null && now > previousTime) {
              fpsText = `${Math.round((quality.totalVideoFrames - previousFrames) * 1000 / (now - previousTime))} FPS`;
            }
            previousFrames = quality.totalVideoFrames;
            previousTime = now;
          } catch (error) {
            previousFrames = null;
            if (!fpsWarned) console.warn("[L1beTube] не удалось прочитать FPS видеоплеера", error);
            fpsWarned = true;
          }
        }
        let buffer = 0;
        try {
          for (let index = 0; index < video.buffered.length; index++) {
            const start = video.buffered.start(index);
            const end = video.buffered.end(index);
            if (video.currentTime >= start && video.currentTime <= end) {
              buffer = Math.max(0, end - video.currentTime);
              break;
            }
          }
        } catch (error) {
          if (!bufferWarned) console.warn("[L1beTube] не удалось прочитать буфер видеоплеера", error);
          bufferWarned = true;
        }
        const resolution = video.videoWidth && video.videoHeight ? `${video.videoWidth}×${video.videoHeight}` : "—";
        panel.textContent = `${resolution} · ${fpsText} · Буфер ${buffer.toFixed(1)} с · Пропущено ${dropped}`;
      };
      const timer = setInterval(update, 1000);
      this._c = () => {
        clearInterval(timer);
        document.querySelectorAll(".rt-player-stats").forEach((panel) => panel.remove());
        for (const [player, position] of positionedPlayers) {
          if (player.style.position === "relative") player.style.position = position;
        }
        document.getElementById("rt-playerStats-style")?.remove();
        rtInactive("playerStats");
      };
      update();
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  commentSearch: {
    name: "Поиск по комментариям",
    group: "Удобство",
    init() {
      if (!rtActive("commentSearch")) return;
      d(".rt-comment-search-bar{display:flex;align-items:center;gap:10px;margin:12px 0;padding:9px 12px;border:1px solid var(--yt-spec-10-percent-layer,#444);border-radius:12px;background:var(--yt-spec-base-background,#181818)}.rt-comment-search-input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:var(--yt-spec-text-primary,#f1f1f1);font:500 14px Arial,sans-serif}.rt-comment-search-count{flex:none;color:var(--yt-spec-text-secondary,#aaa);font:12px Arial,sans-serif}.rt-comment-filtered{display:none!important}", "rt-commentSearch-style");
      const apply = () => {
        const bar = document.querySelector(".rt-comment-search-bar");
        const input = bar?.querySelector(".rt-comment-search-input");
        if (!input) return;
        const query = input.value.trim().toLocaleLowerCase("ru");
        const threads = [...document.querySelectorAll("ytd-comment-thread-renderer")];
        const comments = threads.length ? threads : [...document.querySelectorAll("ytd-comment-view-model")];
        let shown = 0;
        for (const comment of comments) {
          const text = (comment.querySelector("#content-text,yt-attributed-string")?.textContent || comment.textContent || "").toLocaleLowerCase("ru");
          const visible = !query || text.includes(query);
          comment.classList.toggle("rt-comment-filtered", !visible);
          if (visible) shown++;
        }
        const count = bar.querySelector(".rt-comment-search-count");
        if (count) count.textContent = query ? `${shown} найдено` : `${comments.length} комментариев`;
      };
      const addSearch = () => {
        if (document.querySelector(".rt-comment-search-bar")) return apply();
        const host = document.querySelector("ytd-comments #header,ytd-comments #title,ytd-comments");
        if (!host) return;
        const bar = document.createElement("div");
        bar.className = "rt-comment-search-bar";
        bar.innerHTML = '<input class="rt-comment-search-input" type="search" placeholder="Найти в комментариях…" aria-label="Поиск по комментариям"><span class="rt-comment-search-count"></span>';
        host.prepend(bar);
        bar.querySelector("input").addEventListener("input", apply);
        apply();
      };
      const stop = rtObserve(addSearch, 1500);
      this._c = () => {
        stop();
        document.querySelectorAll(".rt-comment-filtered").forEach((comment) => comment.classList.remove("rt-comment-filtered"));
        document.querySelectorAll(".rt-comment-search-bar").forEach((bar) => bar.remove());
        document.getElementById("rt-commentSearch-style")?.remove();
        rtInactive("commentSearch");
      };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  dedupeVideos: {
    name: "Скрывать дубликаты видео",
    group: "Лента",
    init() {
      if (!rtActive("dedupeVideos")) return;
      d(".rt-duplicate-video{display:none!important}", "rt-dedupeVideos-style");
      const selector = "ytd-rich-item-renderer,ytd-video-renderer,ytd-grid-video-renderer,ytd-compact-video-renderer";
      const apply = () => {
        const all = [...document.querySelectorAll(selector)];
        all.forEach((card) => card.classList.remove("rt-duplicate-video"));
        const cards = all.filter((card) => !card.parentElement?.closest(selector));
        const seen = new Set();
        cards.forEach((card) => {
          const href = card.querySelector("a[href*='/watch?v='],a[href*='/shorts/']")?.getAttribute("href") || "";
          const id = href.match(/[?&]v=([\w-]{11})/)?.[1] || href.match(/\/shorts\/([\w-]{11})/)?.[1];
          if (!id) return;
          if (seen.has(id)) card.classList.add("rt-duplicate-video");
          else seen.add(id);
        });
      };
      const stop = rtObserve(apply, 1800);
      this._c = () => {
        stop();
        document.querySelectorAll(".rt-duplicate-video").forEach((card) => card.classList.remove("rt-duplicate-video"));
        document.getElementById("rt-dedupeVideos-style")?.remove();
        rtInactive("dedupeVideos");
      };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
  breakReminder: {
    name: "Напоминание о перерыве",
    group: "Удобство",
    init() {
      if (!rtActive("breakReminder")) return;
      const readMinutes = () => {
        const value = Number(localStorage.getItem("rt-break-reminder-minutes") || "60");
        return Math.min(180, Math.max(15, Number.isFinite(value) ? value : 60));
      };
      let watchedSeconds = 0;
      let lastTick = Date.now();
      const timer = setInterval(() => {
        const now = Date.now();
        const elapsed = Math.min(10, Math.max(0, (now - lastTick) / 1000));
        lastTick = now;
        const video = rtVideo();
        if (!video || video.paused || video.ended || document.visibilityState !== "visible") return;
        watchedSeconds += elapsed;
        const interval = readMinutes() * 60;
        if (watchedSeconds >= interval) {
          watchedSeconds %= interval;
          rtToast("Пора сделать небольшой перерыв.");
        }
      }, 5000);
      this._c = () => { clearInterval(timer); rtInactive("breakReminder"); };
    },
    cleanup() { this._c?.(); this._c = null; },
  },
});

const rtActiveModules = new Set();
function rtActive(k) {
  if (rtActiveModules.has(k)) return false;
  rtActiveModules.add(k);
  return true;
}
function rtInactive(k) {
  rtActiveModules.delete(k);
}
function rtVid() {
  const v = new URLSearchParams(location.search).get("v");
  if (v) return v;
  const w = document.querySelector("ytd-watch-flexy[video-id]");
  if (w) return w.getAttribute("video-id");
  const m = location.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{11})/);
  return m ? m[1] : null;
}
function rtPlayer() {
  return document.getElementById("movie_player");
}
function rtVideo() {
  return document.querySelector("#movie_player video");
}
function rtApi() {
  const p = rtPlayer();
  try {
    return p && typeof p.getDuration === "function"
      ? p
      : window.yt?.player?.getPlayerById?.("movie_player") || p;
  } catch {
    return p;
  }
}
const rtObserveTasks = new Set();
const rtObservePollInterval = 2500;
let rtObserveTimer = null;
let rtObserveNavigationTimer = null;
const rtRunObserverTask = (task) => {
  if (!rtObserveTasks.has(task) || document.visibilityState === "hidden") return;
  try { task.fn(); } catch (error) { console.error("[L1beTube] ошибка обработчика", error); }
};
const rtRunObserverTasks = (force = false) => {
  const now = Date.now();
  for (const task of [...rtObserveTasks]) {
    if (force || now >= task.nextRunAt) {
      if (!force) task.nextRunAt = now + task.interval;
      rtRunObserverTask(task);
    }
  }
};
const rtScheduleObserverRefresh = () => {
  if (!rtObserveTasks.size) return;
  clearTimeout(rtObserveNavigationTimer);
  rtObserveNavigationTimer = setTimeout(() => {
    rtObserveNavigationTimer = null;
    rtRunObserverTasks(true);
  }, 220);
};
const rtOnObserverVisibilityChange = () => {
  if (document.visibilityState === "visible") rtScheduleObserverRefresh();
};
function rtObserve(fn, ms) {
  const interval = Math.max(rtObservePollInterval, Number(ms) || rtObservePollInterval);
  const task = { fn, interval, nextRunAt: Date.now() + interval };
  const isFirstTask = rtObserveTasks.size === 0;
  rtObserveTasks.add(task);
  if (isFirstTask) {
    rtObserveTimer = setInterval(rtRunObserverTasks, rtObservePollInterval);
    document.addEventListener("yt-navigate-finish", rtScheduleObserverRefresh);
    document.addEventListener("yt-navigate-start", rtScheduleObserverRefresh);
    document.addEventListener("visibilitychange", rtOnObserverVisibilityChange);
  }
  rtRunObserverTask(task);
  return () => {
    if (!rtObserveTasks.delete(task) || rtObserveTasks.size) return;
    clearInterval(rtObserveTimer);
    rtObserveTimer = null;
    clearTimeout(rtObserveNavigationTimer);
    rtObserveNavigationTimer = null;
    document.removeEventListener("yt-navigate-finish", rtScheduleObserverRefresh);
    document.removeEventListener("yt-navigate-start", rtScheduleObserverRefresh);
    document.removeEventListener("visibilitychange", rtOnObserverVisibilityChange);
  };
}
function rtFmtTime(s) {
  if (!isFinite(s) || s < 0) s = 0;
  s = Math.round(s);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const x = s % 60;
  return h
    ? h + ":" + String(m).padStart(2, "0") + ":" + String(x).padStart(2, "0")
    : m + ":" + String(x).padStart(2, "0");
}
function rtFmtNum(n) {
  n = +n || 0;
  if (n >= 1e6)
    return (n / 1e6).toFixed(1).replace(/\.0$/, "").replace(".", ",") + " млн";
  if (n >= 1e3)
    return (n / 1e3).toFixed(1).replace(/\.0$/, "").replace(".", ",") + " тыс.";
  return "" + n;
}
const RT_MONTHS = {
  "янв": 0, "января": 0, "фев": 1, "февраля": 1, "мар": 2, "марта": 2,
  "апр": 3, "апреля": 3, "май": 4, "мая": 4, "июн": 5, "июня": 5,
  "июл": 6, "июля": 6, "авг": 7, "августа": 7, "сен": 8, "сентября": 8,
  "окт": 9, "октября": 9, "ноя": 10, "ноября": 10, "дек": 11, "декабря": 11,
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7,
  sep: 8, oct: 9, nov: 10, dec: 11,
};
function rtRelDate(text) {
  if (!text) return null;
  const low = ("" + text).toLowerCase().trim();
  if (low === "сегодня" || low === "только что") return new Date();
  if (low.startsWith("вчера")) {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    d.setHours(0, 0, 0, 0);
    return d;
  }
  let m = low.match(/(\d{1,2})\s+([a-zа-яё]+)\s+(\d{4})/);
  if (m) {
    const mon = RT_MONTHS[m[2].slice(0, 3)] ?? RT_MONTHS[m[2]];
    if (mon !== undefined) return new Date(+m[3], mon, +m[1]);
  }
  m = low.match(/([a-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
  if (m) {
    const mon = RT_MONTHS[m[1].slice(0, 3)];
    if (mon !== undefined) return new Date(+m[3], mon, +m[2]);
  }
  m = low.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  m = low.match(/(\d+)\s*(секунд|минут|час|дн|недел|месяц|год|лет|second|minute|hour|day|week|month|year)/);
  if (m) {
    const n = +m[1];
    const u = m[2];
    let ms = n * 864e5;
    if (u.startsWith("сек") || u.startsWith("second")) ms = n * 1e3;
    else if (u.startsWith("мин") || u.startsWith("minute")) ms = n * 6e4;
    else if (u.startsWith("час") || u.startsWith("hour")) ms = n * 36e5;
    else if (u.startsWith("недел") || u.startsWith("week")) ms = n * 6048e5;
    else if (u.startsWith("месяц") || u.startsWith("month")) ms = n * 2592e6;
    else if (u.startsWith("год") || u.startsWith("лет") || u.startsWith("year")) ms = n * 31536e6;
    return new Date(Date.now() - ms);
  }
  return null;
}
function rtFmtDate(d) {
  return d.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
function rtFmtDateTime(d, approximate = false) {
  return `${rtFmtDate(d)} · ${approximate ? "~" : ""}${d.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })}`;
}
async function rtTranslate(text) {
  const clean = ("" + text).trim().slice(0, 450);
  if (!clean) return null;
  try {
    const u =
      "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ru&dt=t&q=" +
      encodeURIComponent(clean);
    const r = await fetch(u);
    if (r.ok) {
      const j = await r.json();
      const out = (j[0] || []).map((x) => x[0] || "").join("");
      if (out) return out;
    }
  } catch {}
  for (const pair of ["auto|ru", "en|ru"]) {
    try {
      const u =
        "https://api.mymemory.translated.net/get?q=" +
        encodeURIComponent(clean) +
        "&langpair=" +
        pair;
      const r = await fetch(u);
      if (!r.ok) continue;
      const j = await r.json();
      const out = j?.responseData?.translatedText;
      if (out && !/INVALID|QUERY LENGTH|NO QUERY/i.test(out)) return out;
    } catch {}
  }
  return null;
}
async function rtCopyText(value) {
  const text = String(value ?? "");
  if (!text) throw new Error("Пустой текст");
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
  document.body.append(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("Буфер обмена недоступен");
  return true;
}
function rtToast(msg) {
  d(
    ".rt-toast{position:fixed;left:16px;bottom:16px;z-index:2147483647;background:rgba(20,22,29,.94);color:#fff;padding:10px 14px;border-radius:10px;font:13px 'PT Sans',sans-serif;opacity:0;transition:opacity .2s;pointer-events:none;max-width:70vw;box-shadow:0 8px 30px rgba(0,0,0,.4)}",
    "rt-toast-style",
  );
  let t = document.querySelector(".rt-toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "rt-toast";
    document.body.append(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  clearTimeout(t._rtT);
  t._rtT = setTimeout(() => {
    t.style.opacity = "0";
  }, 2200);
}
function rtHud(text) {
  const p = rtPlayer();
  if (!p) return;
  d(
    ".rt-hud{position:absolute;top:70px;left:50%;transform:translateX(-50%);z-index:9999;background:rgba(0,0,0,.78);color:#fff;padding:8px 14px;border-radius:8px;font:700 15px sans-serif;opacity:0;transition:opacity .15s;pointer-events:none}",
    "rt-hud-style",
  );
  let h = p.querySelector(".rt-hud");
  if (!h) {
    h = document.createElement("div");
    h.className = "rt-hud";
    p.append(h);
  }
  h.textContent = text;
  h.style.opacity = "1";
  clearTimeout(h._rtT);
  h._rtT = setTimeout(() => {
    h.style.opacity = "0";
  }, 700);
}

let storedSettings = null;
try {
  storedSettings = await GM_getValue("rt-settings-allfree", null);
} catch (error) {
  console.warn("[L1beTube] не удалось прочитать настройки", error);
}
let storedMenuTheme = "light";
try {
  const savedMenuTheme = await GM_getValue("rt-menu-theme", "light");
  if (savedMenuTheme === "dark" || savedMenuTheme === "light") storedMenuTheme = savedMenuTheme;
} catch (error) {
  console.warn("[L1beTube] не удалось прочитать тему меню", error);
}
const newFeatureKeys = new Set(["customFont", "copyVideoTitle", "playbackSpeedButton", "rememberVolume", "hideShorts", "compactHeader", "hideLiveChat", "disableAutoplay", "ambientModeOff", "roundedThumbnails", "hideEndScreenCards", "widePlayer", "hideComments", "backToTop", "classicYouTube", "hideMerchShelves", "hideMixes", "hideCommunityPosts", "hideVideoBadges", "hideMetadataLine", "hideRelatedVideos", "hidePlaylistPanel", "autoTheaterMode", "pauseWhenTabHidden", "keyboardSeekShortcuts", "keyboardVolumeShortcuts", "autoExpandDescription", "copyVideoId", "focusMode", "filterRecommendations", "watchLaterTags", "bookmarkMoments", "subtitleStyle", "hideWatchedVideos", "watchTimeStats", "keywordFilter", "hideLivePremieres", "channelPlaybackProfiles", "playerStats", "commentSearch", "dedupeVideos", "breakReminder"]);
const n = Object.fromEntries(Object.keys(a).map((key) => {
  const saved = storedSettings?.[key]?.enabled;
  const defaultEnabled = key !== "colorTheme" && !newFeatureKeys.has(key);
  return [key, { enabled: typeof saved === "boolean" ? saved : defaultEnabled }];
}));
const copyChannelLinkDefaultMigrated = storedSettings?.__copyChannelLinkDefaultApplied === true;
if (!copyChannelLinkDefaultMigrated) {
  n.copyChannelLink.enabled = true;
}
n.__copyChannelLinkDefaultApplied = true;
const settingsNeedMigration = !storedSettings || Object.keys(a).some((key) =>
  typeof storedSettings?.[key]?.enabled !== "boolean"
) || !copyChannelLinkDefaultMigrated;
const saveSettings = () => {
  try {
    const result = GM_setValue("rt-settings-allfree", n);
    if (result && typeof result.catch === "function") result.catch((e) => console.warn("[L1beTube] не удалось сохранить настройки", e));
  } catch (error) {
    console.warn("[L1beTube] не удалось сохранить настройки", error);
  }
};
const featureRuntimeStatus = Object.create(null);
const p = (key, force = false) => {
  const feature = a[key];
  if (!feature || !n[key]) return false;
  if (n[key].enabled) {
    if (featureRuntimeStatus[key]?.state === "active" && !force) return true;
    if (force && featureRuntimeStatus[key]?.state === "active") {
      try { feature.cleanup?.(); } catch (error) { console.warn(`[L1beTube] ошибка перезапуска «${feature.name || key}»`, error); }
      rtInactive(key);
      featureRuntimeStatus[key] = null;
    }
    try {
      feature.init();
      featureRuntimeStatus[key] = { state: "active", message: "Модуль инициализирован" };
      return true;
    } catch (error) {
      try { feature.cleanup?.(); } catch {}
      rtInactive(key);
      featureRuntimeStatus[key] = { state: "error", message: error?.message || "Ошибка запуска" };
      console.error(`[L1beTube] ошибка функции «${feature.name || key}»`, error);
      return false;
    }
  }
  let cleanupError = null;
  try { feature.cleanup?.(); }
  catch (error) {
    cleanupError = error;
    console.warn(`[L1beTube] ошибка очистки «${feature.name || key}»`, error);
  }
  rtInactive(key);
  document.querySelectorAll(`style[id^="rt-${key}"]`).forEach((style) => style.remove());
  featureRuntimeStatus[key] = cleanupError
    ? { state: "error", message: cleanupError?.message || "Ошибка выключения" }
    : { state: "off", message: "Выключено" };
  return !cleanupError;
};
const CLASSIC_VISUAL_KEYS = [
  "hideUIElements", "pageAnimations", "customFont", "fullTitles", "fourInRow",
  "theme", "colorTheme", "studioLayout", "chooseFont", "menuBtnOnHover",
  "tabIcon", "hideTitleCount", "compactHeader", "roundedThumbnails", "widePlayer",
  "hideMerchShelves", "hideMixes", "hideCommunityPosts", "hideVideoBadges",
  "hideMetadataLine", "hideRelatedVideos", "hidePlaylistPanel", "copyChannelLink",
  "copyVideoId", "focusMode",
];
if (window !== window.top || location.pathname.startsWith("/embed")) return;
// Запускаем каждый включённый модуль; в классическом режиме косметические
// модули пропускаются и восстанавливаются только после выключения режима.
for (const key of Object.keys(a)) {
  if (!n[key]?.enabled) continue;
  if (n.classicYouTube?.enabled && CLASSIC_VISUAL_KEYS.includes(key)) continue;
  p(key);
}
let trustedPolicy = null;
try { trustedPolicy = trustedTypes.createPolicy("l1betube", { createHTML: (value) => value }); } catch {}
const asTrustedHTML = (value) => trustedPolicy?.createHTML(value) ?? value;
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));
const featureDescriptions = {
  hideUIElements: "Убирает второстепенные блоки и лишние элементы YouTube.",
  pageAnimations: "Добавляет мягкое появление карточек и элементов страницы.",
  customFont: "Применяет шрифт Ubuntu к основным элементам YouTube.",
  downloadVideo: "Добавляет кнопку загрузки ролика с выбором качества.",
  translateComments: "Добавляет перевод иностранных комментариев на русский.",
  preferredQuality: "Старается автоматически выбрать заданное качество воспроизведения.",
  remainingTime: "Показывает, сколько времени осталось до конца ролика.",
  saveProgress: "Запоминает позицию просмотра и предлагает продолжить с неё.",
  noAutoPause: "Отключает автоматическую паузу при длительном просмотре.",
  fullscreenScroll: "Позволяет прокручивать страницу, не выходя из полноэкранного режима.",
  playerKeysEverywhere: "Расширяет действие горячих клавиш плеера за пределы самого плеера.",
  autofocusPlayer: "Переводит фокус на видеоплеер при открытии ролика.",
  wheelVolume: "Изменяет громкость прокруткой колеса мыши над плеером.",
  wheelSpeed: "Изменяет скорость воспроизведения прокруткой колеса мыши.",
  noLoudnessNormalization: "Отключает выравнивание громкости со стороны YouTube.",
  noVoiceBoost: "Отключает дополнительное усиление голосовой дорожки YouTube.",
  russianSubsFirst: "Ставит русские субтитры выше остальных вариантов в списке.",
  returnDislikes: "Показывает оценку дизлайков через внешний сервис Return YouTube Dislike.",
  uploadDate: "Показывает дату и время публикации; если YouTube отдаёт только относительную дату, время помечается как приблизительное.",
  fullTitles: "Не обрезает длинные заголовки видео в ленте.",
  fourInRow: "Размещает четыре карточки видео в одной строке.",
  markWatched: "Визуально отмечает видео, которые уже открывались.",
  channelVideoCount: "Добавляет количество опубликованных видео рядом с каналом.",
  noChannelTrailer: "Скрывает автоматический трейлер на странице канала.",
  searchNewTab: "Открывает результаты поиска в новой вкладке.",
  channelFromRecommendations: "Добавляет быстрый переход на канал из блока рекомендаций.",
  theme: "Выбирай готовое оформление YouTube: тёмные, светлые, холодные и яркие палитры.",
  colorTheme: "Меняет палитру сайта, шапки, меню, логотипа и иконки вкладки; есть готовые темы.",
  studioLayout: "Оформляет YouTube как современный тёмный видеокаталог; сохраняет нативную сетку и горизонтальную полку Shorts.",
  chooseFont: "Позволяет выбрать шрифт для интерфейса YouTube.",
  menuBtnOnHover: "Показывает дополнительную кнопку меню при наведении.",
  tabIcon: "Использует альтернативную иконку вкладки YouTube.",
  hideTitleCount: "Убирает счётчик уведомлений из заголовка вкладки.",
  copyTimestampLink: "Копирует ссылку на ролик, которая открывается с текущей секунды.",
  pictureInPictureButton: "Выносит видео в отдельное плавающее окно поверх других приложений.",
  loopVideoButton: "Повторяет текущий ролик после завершения, пока режим включён.",
  cinemaFocusButton: "Затемняет страницу вокруг видео, не меняя яркость самого плеера.",
  copyVideoTitle: "Копирует название открытого ролика в буфер обмена.",
  playbackSpeedButton: "Добавляет кнопку быстрого переключения скорости воспроизведения.",
  rememberVolume: "Сохраняет выбранную громкость и состояние без звука между роликами.",
  hideShorts: "Скрывает полки, карточки и значок Shorts в боковом меню.",
  compactHeader: "Уменьшает высоту шапки YouTube и делает её компактнее.",
  hideLiveChat: "Скрывает чат на страницах прямых трансляций.",
  disableAutoplay: "Выключает переключатель автоматического запуска следующего ролика.",
  ambientModeOff: "Убирает световые эффекты вокруг видеоплеера.",
  roundedThumbnails: "Добавляет мягкие скругления миниатюрам и карточкам видео.",
  hideEndScreenCards: "Скрывает конечные карточки и подсказки внутри плеера.",
  widePlayer: "Расширяет область видеоплеера в режиме «Театр».",
  hideComments: "Скрывает блок комментариев на страницах видео.",
  backToTop: "Добавляет плавающую кнопку для быстрого возврата к началу страницы.",
  classicYouTube: "Отключает дополнительное оформление, пользовательские темы и косметические эффекты. Исходные настройки сохраняются и восстанавливаются после выключения.",
  hideMerchShelves: "Убирает полки с товарами, мерчем и покупками из рекомендаций.",
  hideMixes: "Скрывает автоматические миксы и радио-плейлисты.",
  hideCommunityPosts: "Убирает публикации сообществ из видео-ленты и рекомендаций.",
  hideVideoBadges: "Скрывает дополнительные бейджи на миниатюрах, не меняя сами превью.",
  hideMetadataLine: "Скрывает просмотры и дату публикации под карточками роликов.",
  hideRelatedVideos: "Убирает колонку рекомендаций на странице просмотра.",
  hidePlaylistPanel: "Скрывает боковую панель текущего плейлиста возле плеера.",
  autoTheaterMode: "Автоматически включает режим кинотеатра при открытии нового ролика.",
  pauseWhenTabHidden: "Ставит видео на паузу, когда вкладка YouTube становится скрытой.",
  keyboardSeekShortcuts: "Alt + J/L — перемотка на 10 секунд; Shift + Alt + J/L — на 30 секунд.",
  keyboardVolumeShortcuts: "Alt + ↑/↓ — изменение громкости шагом 5 процентов.",
  autoExpandDescription: "Автоматически раскрывает свёрнутое описание на странице ролика.",
  copyChannelLink: "Добавляет рядом с кнопкой подписки копирование ссылки на канал.",
  copyVideoId: "Добавляет кнопку копирования уникального ID текущего видео.",
  focusMode: "Скрывает боковую навигацию и рекомендации, расширяя основную область просмотра.",
  filterRecommendations: "Скрывает видео выбранных каналов и ролики вне заданного диапазона длительности.",
  watchLaterTags: "Сохраняет открытое видео в личный список и позволяет добавить к нему метку.",
  bookmarkMoments: "Сохраняет текущий момент ролика вместе с заметкой и ссылкой для быстрого возврата.",
  subtitleStyle: "Позволяет увеличить субтитры и настроить плотность их фоновой подложки.",
  hideWatchedVideos: "Убирает из ленты ролики, просмотренные почти до конца.",
  watchTimeStats: "Локально считает время воспроизведения и показывает сводку за день и неделю.",
  keywordFilter: "Скрывает карточки, в заголовке которых есть заданные слова или фразы.",
  hideLivePremieres: "Убирает из ленты прямые эфиры и премьеры, не скрывая обычные видео.",
  channelPlaybackProfiles: "Автоматически задаёт сохранённую громкость и скорость для выбранного канала.",
  playerStats: "Показывает разрешение, оценку FPS, буфер и число пропущенных кадров.",
  commentSearch: "Добавляет строку поиска и фильтрует комментарии по введённому тексту.",
  dedupeVideos: "Оставляет первое появление видео и скрывает повторные карточки в текущей ленте.",
  breakReminder: "Напоминает сделать перерыв после выбранного времени активного просмотра.",
};
const groupMeta = {
  "Базовые": { title: "Основные", subtitle: "Общие настройки страницы", icon: "✦" },
  "Видео": { title: "Видеоплеер", subtitle: "Воспроизведение и инструменты", icon: "▶" },
  "Лента": { title: "Лента и каналы", subtitle: "Карточки, рекомендации и поиск", icon: "▦" },
  "Интерфейс": { title: "Внешний вид", subtitle: "Темы, цвета и оформление", icon: "◈" },
  "Удобство": { title: "Удобство", subtitle: "Быстрые действия и дополнительные инструменты", icon: "✧" },
};
const featureCollator = new Intl.Collator("ru", { sensitivity: "base", numeric: true });
const groupList = [...new Set(Object.values(a).map((feature) => feature.group || "Базовые"))]
  .sort((left, right) => featureCollator.compare(groupMeta[left]?.title || left, groupMeta[right]?.title || right));
const groupIcon = (group) => groupMeta[group]?.icon || "•";
const featureDescription = (key, feature) => featureDescriptions[key] || `Дополнительная настройка «${feature.name}» для YouTube.`;
const featureGroup = (feature) => feature.group || "Базовые";
const featureIcons = { studioLayout: "▦", downloadVideo: "⇩", translateComments: "文", preferredQuality: "▤", returnDislikes: "▼", saveProgress: "◷", copyTimestampLink: "⏱", pictureInPictureButton: "▣", loopVideoButton: "↻", cinemaFocusButton: "◐", copyVideoTitle: "▣", playbackSpeedButton: "⏩", rememberVolume: "♫", hideShorts: "▥", compactHeader: "↕", hideLiveChat: "☷", disableAutoplay: "⏭", ambientModeOff: "◌", roundedThumbnails: "▣", hideEndScreenCards: "⊘", widePlayer: "↔", hideComments: "☷", backToTop: "↑", classicYouTube: "◉", hideMerchShelves: "▤", hideMixes: "♫", hideCommunityPosts: "▤", hideVideoBadges: "◆", hideMetadataLine: "◷", hideRelatedVideos: "▥", hidePlaylistPanel: "▤", autoTheaterMode: "▣", pauseWhenTabHidden: "Ⅱ", keyboardSeekShortcuts: "↔", keyboardVolumeShortcuts: "♪", autoExpandDescription: "⌄", copyChannelLink: "↗", copyVideoId: "#", focusMode: "◐", filterRecommendations: "▽", watchLaterTags: "☆", bookmarkMoments: "◆", subtitleStyle: "CC", hideWatchedVideos: "✓", watchTimeStats: "◷", keywordFilter: "⌕", hideLivePremieres: "◉", channelPlaybackProfiles: "♫", playerStats: "▤", commentSearch: "⌕", dedupeVideos: "≡", breakReminder: "☕" };
let menu = null;
let menuTheme = storedMenuTheme === "dark" ? "dark" : "light";
const setMenuTheme = (theme) => {
  menuTheme = theme === "dark" ? "dark" : "light";
  const appWindow = menu?.root.querySelector(".app-window");
  appWindow?.classList.toggle("theme-dark", menuTheme === "dark");
  const toggle = menu?.root.querySelector("[data-menu-theme-toggle]");
  if (toggle) {
    const dark = menuTheme === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", `Переключить на ${dark ? "светлую" : "тёмную"} тему`);
    toggle.title = `Переключить на ${dark ? "светлую" : "тёмную"} тему`;
    const icon = toggle.querySelector("[data-menu-theme-icon]");
    if (icon) icon.textContent = dark ? "☀" : "☾";
  }
  try {
    const result = GM_setValue("rt-menu-theme", menuTheme);
    if (result && typeof result.catch === "function") {
      result.catch((error) => console.warn("[L1beTube] не удалось сохранить тему меню", error));
    }
  } catch (error) {
    console.warn("[L1beTube] не удалось сохранить тему меню", error);
  }
};
let activeCategory = "all";
let lastFocusedElement = null;
let previousDocumentOverflow = "";
const selectedQuality = () => localStorage.getItem("rt-chosen-quality") || "1080p";
const defaultColors = {
  page: "#0f0f0f", surface: "#181818", header: "#0f0f0f", sidebar: "#111111",
  text: "#f1f1f1", muted: "#aaaaaa", accent: "#ff0033", accentText: "#ffffff",
  logo: "#ff0033", border: "#303030", chip: "#272727", input: "#121212",
  button: "#272727", progress: "#ff0033", player: "#ffffff", like: "#ffffff", dislike: "#ff0033",
};
const colorPresets = {
  classic: { title: "YouTube Classic", colors: { ...defaultColors } },
  studio: { title: "Studio Graphite", colors: { page: "#151515", surface: "#202020", header: "#171717", sidebar: "#151515", text: "#f5f5f5", muted: "#a5a5a5", accent: "#e62117", accentText: "#ffffff", logo: "#e62117", border: "#323232", chip: "#292929", input: "#1c1c1c", button: "#2b2b2b", progress: "#e62117", player: "#f5f5f5", like: "#42b66b", dislike: "#e15b67" } },
  midnight: { title: "Midnight Blue", colors: { page: "#0a1020", surface: "#111b30", header: "#0b1428", sidebar: "#0c172d", text: "#e9f1ff", muted: "#9db0ca", accent: "#4d9dff", accentText: "#ffffff", logo: "#4d9dff", border: "#263956", chip: "#1c2a43", input: "#101c31", button: "#243956", progress: "#4d9dff", player: "#e9f1ff", like: "#67c8ff", dislike: "#ff6b86" } },
  emerald: { title: "Emerald", colors: { page: "#071411", surface: "#0f211b", header: "#081913", sidebar: "#0a1c16", text: "#e7fff5", muted: "#94b9a8", accent: "#22c58b", accentText: "#062116", logo: "#22c58b", border: "#204b3a", chip: "#153126", input: "#0c1e17", button: "#17412f", progress: "#22c58b", player: "#e7fff5", like: "#32d49a", dislike: "#ff788a" } },
  violet: { title: "Violet Night", colors: { page: "#100d19", surface: "#1c1628", header: "#120e1c", sidebar: "#171124", text: "#f1eaff", muted: "#b2a5c9", accent: "#a78bfa", accentText: "#160d28", logo: "#a78bfa", border: "#392a52", chip: "#2b203e", input: "#171124", button: "#302343", progress: "#a78bfa", player: "#f1eaff", like: "#b59bff", dislike: "#ff7b9b" } },
  rose: { title: "Rose", colors: { page: "#180e13", surface: "#24151d", header: "#1a0e14", sidebar: "#1f1118", text: "#ffedf2", muted: "#cfacb8", accent: "#ff6f91", accentText: "#2a0a15", logo: "#ff6f91", border: "#4a2a36", chip: "#321d27", input: "#1f1219", button: "#3a202c", progress: "#ff6f91", player: "#ffedf2", like: "#ff8eaa", dislike: "#ff536c" } },
  amber: { title: "Amber", colors: { page: "#171209", surface: "#241c0d", header: "#1b1508", sidebar: "#201807", text: "#fff6df", muted: "#c9b991", accent: "#f3b33d", accentText: "#201505", logo: "#f3b33d", border: "#49391e", chip: "#34270f", input: "#201808", button: "#3c2d10", progress: "#f3b33d", player: "#fff6df", like: "#f3c35f", dislike: "#e85d5d" } },
  light: { title: "Light", colors: { page: "#f5f6f8", surface: "#ffffff", header: "#ffffff", sidebar: "#f0f2f5", text: "#151922", muted: "#657084", accent: "#e62117", accentText: "#ffffff", logo: "#e62117", border: "#d5d9e0", chip: "#e9edf3", input: "#ffffff", button: "#e9edf3", progress: "#e62117", player: "#151922", like: "#2f9d66", dislike: "#d84c4c" } },
  nord: { title: "Nord Frost", colors: { page: "#202833", surface: "#293442", header: "#1c2530", sidebar: "#222d39", text: "#eceff4", muted: "#b0bac8", accent: "#88c0d0", accentText: "#17212b", logo: "#88c0d0", border: "#465568", chip: "#344252", input: "#222d39", button: "#3a4b5e", progress: "#88c0d0", player: "#eceff4", like: "#a3be8c", dislike: "#bf616a" } },
  ocean: { title: "Deep Ocean", colors: { page: "#071c2b", surface: "#0d2b40", header: "#082338", sidebar: "#09263a", text: "#e7f7ff", muted: "#8fb6c9", accent: "#20b8d5", accentText: "#06202b", logo: "#20b8d5", border: "#19465e", chip: "#12364c", input: "#0a2639", button: "#17465e", progress: "#20b8d5", player: "#e7f7ff", like: "#41d6a5", dislike: "#ff7185" } },
  graphite: { title: "Graphite Pro", colors: { page: "#17191d", surface: "#20242a", header: "#14171b", sidebar: "#191d22", text: "#f4f5f7", muted: "#a1a8b2", accent: "#ff465d", accentText: "#ffffff", logo: "#ff465d", border: "#363d46", chip: "#2b3038", input: "#1a1e23", button: "#303741", progress: "#ff465d", player: "#f4f5f7", like: "#54c78a", dislike: "#ff6678" } },
  lavender: { title: "Lavender", colors: { page: "#151322", surface: "#211d34", header: "#171428", sidebar: "#1b1930", text: "#f4f0ff", muted: "#b5accf", accent: "#b59cff", accentText: "#211538", logo: "#b59cff", border: "#40375c", chip: "#302947", input: "#1d1a31", button: "#382f50", progress: "#b59cff", player: "#f4f0ff", like: "#77d6b0", dislike: "#ff809b" } },
  sunset: { title: "Sunset", colors: { page: "#211419", surface: "#302027", header: "#24151b", sidebar: "#291921", text: "#fff1e9", muted: "#d3a99b", accent: "#ff8257", accentText: "#2a110b", logo: "#ff8257", border: "#5c3940", chip: "#432a31", input: "#2a1b22", button: "#4b3036", progress: "#ff8257", player: "#fff1e9", like: "#8bd49b", dislike: "#ff657b" } },
};
Object.assign(colorPresets, {
  cyberpunk: { title: "Cyberpunk", colors: { page: "#100b1b", surface: "#1c1230", header: "#120d22", sidebar: "#160e28", text: "#fff0ff", muted: "#b7a3d8", accent: "#ff3bd4", accentText: "#16071b", logo: "#00e5ff", border: "#58336d", chip: "#2c1b42", input: "#170f27", button: "#38204f", progress: "#ff3bd4", player: "#fff0ff", like: "#00e5a8", dislike: "#ff5277" } },
  crimson: { title: "Crimson", colors: { page: "#17090d", surface: "#260f16", header: "#1b0a10", sidebar: "#210c13", text: "#fff0f2", muted: "#d2a7af", accent: "#f43f5e", accentText: "#fff", logo: "#f43f5e", border: "#55202e", chip: "#35131e", input: "#210d14", button: "#3d1723", progress: "#f43f5e", player: "#fff0f2", like: "#6ee7a0", dislike: "#fb7185" } },
  matrix: { title: "Matrix", colors: { page: "#06110a", surface: "#0b1c10", header: "#07150b", sidebar: "#09190d", text: "#e4ffe9", muted: "#91b69a", accent: "#35e36f", accentText: "#041008", logo: "#35e36f", border: "#1b4a29", chip: "#12301b", input: "#09170d", button: "#174023", progress: "#35e36f", player: "#e4ffe9", like: "#35e36f", dislike: "#ff6b78" } },
  arctic: { title: "Arctic", colors: { page: "#101923", surface: "#1a2836", header: "#111e2a", sidebar: "#152331", text: "#eff8ff", muted: "#a6bdce", accent: "#7dd3fc", accentText: "#082032", logo: "#7dd3fc", border: "#31485c", chip: "#24394d", input: "#142331", button: "#2a4054", progress: "#7dd3fc", player: "#eff8ff", like: "#6ee7b7", dislike: "#fb7185" } },
  sakura: { title: "Sakura", colors: { page: "#1b1119", surface: "#291a27", header: "#21141f", sidebar: "#241723", text: "#fff0f7", muted: "#d1afc2", accent: "#f9a8d4", accentText: "#32152a", logo: "#f9a8d4", border: "#51354b", chip: "#3a2637", input: "#211722", button: "#462d42", progress: "#f9a8d4", player: "#fff0f7", like: "#86d8b5", dislike: "#fb7185" } },
  solarized: { title: "Solarized", colors: { page: "#002b36", surface: "#073642", header: "#002b36", sidebar: "#06313d", text: "#eee8d5", muted: "#93a1a1", accent: "#2aa198", accentText: "#002b36", logo: "#2aa198", border: "#31545b", chip: "#12434d", input: "#073642", button: "#174b54", progress: "#b58900", player: "#eee8d5", like: "#859900", dislike: "#dc322f" } },
  mono: { title: "Monochrome", colors: { page: "#101010", surface: "#1c1c1c", header: "#121212", sidebar: "#171717", text: "#f4f4f4", muted: "#a0a0a0", accent: "#d5d5d5", accentText: "#151515", logo: "#d5d5d5", border: "#3b3b3b", chip: "#292929", input: "#181818", button: "#303030", progress: "#e0e0e0", player: "#fff", like: "#fff", dislike: "#999" } },
  copper: { title: "Copper", colors: { page: "#18120e", surface: "#261c15", header: "#1d150f", sidebar: "#20170f", text: "#fff4e8", muted: "#cbb29b", accent: "#d58b54", accentText: "#211207", logo: "#d58b54", border: "#4e3728", chip: "#35261b", input: "#211810", button: "#3b2a1b", progress: "#d58b54", player: "#fff4e8", like: "#91c78b", dislike: "#df6670" } },
});
const readColors = () => {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("rt-colors") || "{}"); } catch {}
  const result = { ...defaultColors };
  for (const key of Object.keys(defaultColors)) {
    if (/^#[0-9a-f]{6}$/i.test(String(saved?.[key] || ""))) result[key] = saved[key];
  }
  return result;
};
const readSavedPalettes = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("rt-user-palettes") || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.slice(0, 8).map((entry) => {
      const colors = { ...defaultColors };
      for (const key of Object.keys(defaultColors)) {
        if (/^#[0-9a-f]{6}$/i.test(String(entry?.colors?.[key] || ""))) colors[key] = entry.colors[key];
      }
      return { name: String(entry?.name || "Моя тема").slice(0, 28), colors };
    });
  } catch { return []; }
};
const selectedFontId = () => { const saved = localStorage.getItem("rt-chosen-font") || "inter"; return RT_FONT_OPTIONS.find((item) => item.id === saved || item.name.toLowerCase() === String(saved).toLowerCase())?.id || "inter"; };
const buildFontPanel = () => `<div class="setting-panel font-panel" data-panel="chooseFont" hidden>
  <div class="palette-heading">ВЫБЕРИ ШРИФТ ДЛЯ YOUTUBE</div>
  <div class="font-choice-grid">${RT_FONT_OPTIONS.map((font) => `<button type="button" class="font-choice${font.id === selectedFontId() ? " selected" : ""}" data-font-choice="${font.id}"><span class="font-preview" style="font-family:'${escapeHTML(font.css)}',sans-serif">Aa</span><span class="font-choice-copy"><b>${escapeHTML(font.name)}</b><small>Пример отображения текста</small></span><span class="font-check">✓</span></button>`).join("")}</div>
  <p class="panel-note">Шрифт загружается из Google Fonts. Для загрузки требуется доступ к fonts.googleapis.com.</p>
</div>`;
const buildThemePanel = () => `<div class="setting-panel theme-picker-panel" data-panel="theme" hidden>
  <div class="palette-heading">ГОТОВЫЕ ТЕМЫ</div><div class="preset-grid">${Object.entries(colorPresets).map(([key, preset]) => `<button type="button" class="preset-button" data-theme-preset="${key}" title="Применить ${escapeHTML(preset.title)}"><span class="preset-swatch" style="--preset-a:${preset.colors.accent};--preset-b:${preset.colors.page}"></span><span>${escapeHTML(preset.title)}</span></button>`).join("")}</div>
  <p class="panel-note">Выбор темы включает настройку цветов. Вернуться к исходному оформлению можно через «Классический YouTube».</p>
</div>`;
const buildQualityPanel = () => {
  const groups = [
    { title: "SD", values: ["144p", "240p", "360p", "480p"] },
    { title: "HD", values: ["720p", "1080p"] },
    { title: "4K+", values: ["1440p", "2160p", "max"] },
    { title: "Режим", values: ["auto"] },
  ];
  return `<div class="setting-panel quality-panel" data-panel="preferredQuality" hidden>${groups.map((group) =>
    `<div class="choice-group"><div class="choice-label">${group.title}</div><div class="choice-list">${group.values.map((value) =>
      `<button type="button" class="choice${value === selectedQuality() ? " selected" : ""}" data-quality="${value}">${value === "max" ? "Максимум" : value === "auto" ? "Авто" : value}</button>`
    ).join("")}</div></div>`
  ).join("")}<p class="panel-note">Выбор сохраняется и применяется к следующим видео.</p></div>`;
};
const buildColorPanel = () => {
  const colors = readColors();
  const fields = [
    ["page", "Фон сайта"], ["surface", "Карточки и меню"], ["header", "Верхняя панель"], ["sidebar", "Боковое меню"],
    ["text", "Основной текст"], ["muted", "Вторичный текст"], ["accent", "Акцент"], ["accentText", "Текст на акценте"],
    ["logo", "Логотип и иконка вкладки"], ["border", "Границы"], ["chip", "Категории"], ["input", "Поиск и поля"],
    ["button", "Обычные кнопки"], ["progress", "Прогресс видео"], ["player", "Иконки плеера"], ["like", "Лайк"], ["dislike", "Дизлайк"],
  ];
  const presets = Object.entries(colorPresets).map(([key, preset]) =>
    `<button type="button" class="preset-button" data-color-preset="${key}" title="Применить тему ${escapeHTML(preset.title)}"><span class="preset-swatch" style="--preset-a:${preset.colors.accent};--preset-b:${preset.colors.page}"></span><span>${escapeHTML(preset.title)}</span></button>`
  ).join("");
  const savedPresets = readSavedPalettes().map((preset, index) =>
    `<button type="button" class="preset-button" data-user-palette="${index}" title="Применить сохранённую тему ${escapeHTML(preset.name)}"><span class="preset-swatch" style="--preset-a:${preset.colors.accent};--preset-b:${preset.colors.page}"></span><span>${escapeHTML(preset.name)}</span></button>`
  ).join("");
  const savedSection = savedPresets ? `<div class="palette-heading palette-heading-spaced">МОИ НАБОРЫ</div><div class="preset-grid">${savedPresets}</div>` : "";
  return `<div class="setting-panel color-panel" data-panel="colorTheme" hidden>
    <div class="palette-heading">ГОТОВЫЕ НАБОРЫ</div><div class="preset-grid">${presets}</div>${savedSection}
    <div class="palette-heading palette-heading-spaced">СВОЯ ПАЛИТРА</div>
    <div class="color-grid">${fields.map(([key, title]) =>
      `<label class="color-field"><span>${title}</span><input type="color" class="color-input" data-color-key="${key}" value="${escapeHTML(colors[key])}" aria-label="${title}"></label>`
    ).join("")}</div>
    <div class="palette-actions"><button type="button" class="subtle-button" data-save-palette>Сохранить мой набор</button><button type="button" class="subtle-button" data-export-palette>Экспорт темы</button><label class="subtle-button import-palette-label">Импорт темы<input type="file" accept="application/json,.json" data-import-palette hidden></label><button type="button" class="subtle-button" data-color-reset>Вернуть стандартные цвета</button><span class="palette-note">Изменения применяются сразу и сохраняются автоматически.</span></div>
    <p class="panel-note">Можно менять фон, шапку, меню, текст, кнопки, значок YouTube и элементы плеера. Некоторые отдельные элементы YouTube могут сохранять собственное оформление.</p>
  </div>`;
};
const layoutDefaults = { cardWidth: 405, gap: 22, radius: 18, titleSize: 17, shortsWidth: 360, avatarSize: 46 };
const layoutRanges = {
  cardWidth: [320, 520, "Ширина обычных карточек", "px"],
  gap: [10, 36, "Расстояние между карточками", "px"],
  radius: [0, 28, "Скругление карточек", "px"],
  titleSize: [14, 22, "Размер заголовков", "px"],
  shortsWidth: [280, 440, "Ширина карточек Shorts", "px"],
  avatarSize: [34, 60, "Размер аватаров каналов", "px"],
};
const readLayoutSettings = () => {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("rt-layout-settings") || "{}"); } catch {}
  const values = { ...layoutDefaults };
  for (const key of Object.keys(layoutDefaults)) {
    const range = layoutRanges[key];
    const value = Number(saved?.[key]);
    if (Number.isFinite(value)) values[key] = Math.min(range[1], Math.max(range[0], value));
  }
  return values;
};
const layoutPresets = {
  balanced: { title: "Сбалансированный", values: { ...layoutDefaults } },
  large: { title: "Крупные карточки", values: { cardWidth: 450, gap: 24, radius: 18, titleSize: 18, shortsWidth: 390, avatarSize: 50 } },
  extra: { title: "Очень крупные", values: { cardWidth: 490, gap: 28, radius: 20, titleSize: 20, shortsWidth: 420, avatarSize: 54 } },
  compact: { title: "Компактный", values: { cardWidth: 340, gap: 16, radius: 12, titleSize: 15, shortsWidth: 310, avatarSize: 40 } },
};
const buildLayoutPanel = () => {
  const values = readLayoutSettings();
  const presets = Object.entries(layoutPresets).map(([key, preset]) =>
    `<button type="button" class="preset-button" data-layout-preset="${key}"><span class="preset-swatch" style="--preset-a:#f04b65;--preset-b:#202a3a"></span><span>${escapeHTML(preset.title)}</span></button>`
  ).join("");
  const controls = Object.entries(layoutRanges).map(([key, range]) =>
    `<label class="layout-control"><span class="layout-control-head"><span>${range[2]}</span><output data-layout-output="${key}">${values[key]} ${range[3]}</output></span><input type="range" min="${range[0]}" max="${range[1]}" step="1" value="${values[key]}" data-layout-setting="${key}"></label>`
  ).join("");
  return `<div class="setting-panel layout-panel" data-panel="studioLayout" hidden><div class="palette-heading">ГОТОВЫЕ ВАРИАНТЫ СЕТКИ</div><div class="preset-grid">${presets}</div><div class="palette-heading palette-heading-spaced">ТОЧНАЯ НАСТРОЙКА</div><div class="layout-controls">${controls}</div><p class="panel-note">Изменения применяются после отпускания ползунка. В классическом режиме настройки сетки временно заблокированы.</p></div>`;
};
const readStoredArray = (key, predicate) => {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value.filter(predicate) : [];
  } catch { return []; }
};
const readBlockedChannels = () => readStoredArray("rt-blocked-channels", (item) => item && typeof item.url === "string");
const readWatchLaterItems = () => readStoredArray("rt-watch-later", (item) => item && /^[\w-]{11}$/.test(item.id));
const readVideoBookmarks = () => readStoredArray("rt-video-bookmarks", (item) => item && /^[\w-]{11}$/.test(item.id) && Number.isFinite(Number(item.time)));
const videoUrl = (id, time) => {
  const url = new URL("/watch", location.origin);
  url.searchParams.set("v", id);
  if (Number.isFinite(Number(time))) url.searchParams.set("t", `${Math.floor(Number(time))}s`);
  return url.href;
};
const renderWatchLaterItems = () => {
  const items = readWatchLaterItems();
  return items.length ? items.map((item, index) =>
    `<div class="managed-entry"><a href="${escapeHTML(videoUrl(item.id))}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.title || item.id)}${item.tag ? `<small>Метка: ${escapeHTML(item.tag)}</small>` : ""}</a><button type="button" class="subtle-button" data-watch-later-remove="${index}" aria-label="Удалить из списка">Удалить</button></div>`
  ).join("") : `<p class="panel-note">Список пока пуст. Открой видео и нажми «В список».</p>`;
};
const renderVideoBookmarks = () => {
  const items = readVideoBookmarks();
  return items.length ? items.map((item, index) =>
    `<div class="managed-entry"><a href="${escapeHTML(videoUrl(item.id, item.time))}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.title || item.id)} · ${escapeHTML(rtFmtTime(Number(item.time)))}${item.note ? `<small>${escapeHTML(item.note)}</small>` : ""}</a><button type="button" class="subtle-button" data-video-bookmark-remove="${index}" aria-label="Удалить закладку">Удалить</button></div>`
  ).join("") : `<p class="panel-note">Закладок пока нет. Сохрани текущий момент кнопкой возле плеера.</p>`;
};
const dateKeyAtOffset = (offset = 0) => {
  const date = new Date();
  date.setDate(date.getDate() - offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const readWatchTimeStats = () => {
  try {
    const value = JSON.parse(localStorage.getItem("rt-watch-time-stats") || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch { return {}; }
};
const formatWatchDuration = (seconds) => {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  return hours ? `${hours} ч ${minutes} мин` : `${minutes} мин`;
};
const buildRecommendationPanel = () => {
  let limits = { min: 0, max: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem("rt-recommendation-limits") || "{}");
    limits.min = Math.min(1440, Math.max(0, Math.floor(Number(saved?.min) || 0)));
    limits.max = Math.min(1440, Math.max(0, Math.floor(Number(saved?.max) || 0)));
  } catch {}
  const channels = readBlockedChannels();
  const blockedHTML = channels.length ? channels.map((item, index) =>
    `<div class="managed-entry"><span>${escapeHTML(item.name || item.url)}</span><button type="button" class="subtle-button" data-channel-unblock="${index}">Разрешить</button></div>`
  ).join("") : `<p class="panel-note">Заблокированных каналов нет. Нажми «Скрыть» рядом с каналом в ленте.</p>`;
  return `<div class="setting-panel" data-panel="filterRecommendations" hidden><div class="layout-controls"><label class="layout-control"><span>Мин. длительность (мин; 0 — выкл.)</span><input type="number" min="0" max="1440" step="1" value="${escapeHTML(limits.min)}" data-recommendation-limit="min"></label><label class="layout-control"><span>Макс. длительность (мин; 0 — выкл.)</span><input type="number" min="0" max="1440" step="1" value="${escapeHTML(limits.max)}" data-recommendation-limit="max"></label></div><div class="palette-heading palette-heading-spaced">СКРЫТЫЕ КАНАЛЫ</div><div data-blocked-channel-list>${blockedHTML}</div><p class="panel-note">Фильтр действует на карточки видео и рекомендации; само видео и канал не блокируются.</p></div>`;
};
const buildWatchLaterPanel = () => `<div class="setting-panel" data-panel="watchLaterTags" hidden><div class="palette-heading">МОЙ СПИСОК</div><div data-watch-later-list>${renderWatchLaterItems()}</div></div>`;
const buildBookmarksPanel = () => `<div class="setting-panel" data-panel="bookmarkMoments" hidden><div class="palette-heading">СОХРАНЁННЫЕ МОМЕНТЫ</div><div data-video-bookmarks-list>${renderVideoBookmarks()}</div></div>`;
const buildSubtitlePanel = () => {
  let settings = { size: 125, opacity: 70 };
  try { settings = { ...settings, ...JSON.parse(localStorage.getItem("rt-subtitle-style") || "{}") }; } catch {}
  return `<div class="setting-panel" data-panel="subtitleStyle" hidden><label class="layout-control"><span>Размер текста: <output data-subtitle-output="size">${escapeHTML(settings.size)}%</output></span><input type="range" min="100" max="200" step="5" value="${escapeHTML(settings.size)}" data-subtitle-setting="size"></label><label class="layout-control"><span>Плотность фона: <output data-subtitle-output="opacity">${escapeHTML(settings.opacity)}%</output></span><input type="range" min="0" max="100" step="5" value="${escapeHTML(settings.opacity)}" data-subtitle-setting="opacity"></label><p class="panel-note">Настройки применяются к субтитрам YouTube в видеоплеере.</p></div>`;
};
const buildWatchStatsContent = () => {
  const stats = readWatchTimeStats();
  const today = Number(stats[dateKeyAtOffset(0)]) || 0;
  const week = Array.from({ length: 7 }, (_, index) => Number(stats[dateKeyAtOffset(index)]) || 0).reduce((sum, value) => sum + value, 0);
  return `<div class="palette-actions"><span class="stat-card">Сегодня: <b data-watch-stat="today">${formatWatchDuration(today)}</b></span><span class="stat-card">За 7 дней: <b data-watch-stat="week">${formatWatchDuration(week)}</b></span><button type="button" class="subtle-button" data-watch-stats-reset>Сбросить статистику</button></div><p class="panel-note">Данные хранятся только в локальном хранилище этого браузера.</p>`;
};
const buildWatchStatsPanel = () => `<div class="setting-panel" data-panel="watchTimeStats" hidden>${buildWatchStatsContent()}</div>`;
const readKeywordTerms = () => {
  try {
    const value = JSON.parse(localStorage.getItem("rt-keyword-filter") || "[]");
    return Array.isArray(value) ? value.filter((term) => typeof term === "string" && term.trim()) : [];
  } catch { return []; }
};
const buildKeywordFilterPanel = () => `<div class="setting-panel" data-panel="keywordFilter" hidden><label class="choice-label" for="rt-keyword-filter-input">СЛОВА И ФРАЗЫ (ПО ОДНОЙ НА СТРОКУ)</label><textarea class="rt-keyword-filter-input" id="rt-keyword-filter-input" rows="5" placeholder="пример: спойлер&#10;реклама">${escapeHTML(readKeywordTerms().join("\n"))}</textarea><button type="button" class="subtle-button" data-keyword-filter-save>Сохранить слова</button><p class="panel-note">Поиск не зависит от регистра. Совпадение ищется в названии карточки.</p></div>`;
const normalizeChannelProfilePath = (input) => {
  const value = String(input || "").trim();
  if (!value) return "";
  let path = value;
  try {
    if (/^https?:\/\//i.test(value)) path = new URL(value).pathname;
  } catch { return ""; }
  if (!path.startsWith("/")) path = path.startsWith("@") ? `/${path}` : `/@${path}`;
  path = path.split(/[?#]/)[0];
  const segments = path.split("/").filter(Boolean);
  if (segments[0]?.startsWith("@")) path = `/${segments[0]}`;
  else if (segments[0]?.toLocaleLowerCase("en") === "channel" && segments[1]) path = `/channel/${segments[1]}`;
  path = path.toLocaleLowerCase("en");
  return /^\/@[\w.-]+$/.test(path) || /^\/channel\/[\w-]+$/i.test(path) ? path : "";
};
const readChannelPlaybackProfiles = () => {
  try {
    const value = JSON.parse(localStorage.getItem("rt-channel-playback-profiles") || "[]");
    if (!Array.isArray(value)) return [];
    return value.map((item) => ({
      path: normalizeChannelProfilePath(item?.path),
      volume: Number(item?.volume),
      speed: Number(item?.speed),
    })).filter((item) =>
      item.path && Number.isFinite(item.volume) && item.volume >= 0 && item.volume <= 100 &&
      Number.isFinite(item.speed) && item.speed >= 0.25 && item.speed <= 2
    );
  } catch { return []; }
};
const renderChannelPlaybackProfiles = () => {
  const profiles = readChannelPlaybackProfiles();
  return profiles.length ? profiles.map((profile, index) =>
    `<div class="managed-entry"><span>${escapeHTML(profile.path)} · ${profile.volume}% · ${profile.speed}×</span><button type="button" class="subtle-button" data-channel-profile-remove="${index}">Удалить</button></div>`
  ).join("") : `<p class="panel-note">Профилей пока нет. Укажи @handle канала и желаемые параметры.</p>`;
};
const buildChannelPlaybackProfilesPanel = () => `<div class="setting-panel" data-panel="channelPlaybackProfiles" hidden><div class="layout-controls"><label class="layout-control"><span>Канал (@handle или URL)</span><input type="text" data-channel-profile-field="path" placeholder="@канал"></label><label class="layout-control"><span>Громкость (%)</span><input type="number" data-channel-profile-field="volume" min="0" max="100" value="100"></label><label class="layout-control"><span>Скорость (×)</span><input type="number" data-channel-profile-field="speed" min="0.25" max="2" step="0.05" value="1"></label></div><button type="button" class="subtle-button" data-channel-profile-add>Добавить/обновить профиль</button><div class="palette-heading palette-heading-spaced">СОХРАНЁННЫЕ ПРОФИЛИ</div><div data-channel-profile-list>${renderChannelPlaybackProfiles()}</div><p class="panel-note">Параметры применяются при открытии видео канала. Ручная настройка плеера после этого остаётся доступной.</p></div>`;
const refreshChannelPlaybackProfilesPanel = () => {
  const list = menu?.root.querySelector("[data-channel-profile-list]");
  if (list) list.innerHTML = renderChannelPlaybackProfiles();
};
const readBreakReminderMinutes = () => {
  const value = Number(localStorage.getItem("rt-break-reminder-minutes") || "60");
  return Math.min(180, Math.max(15, Number.isFinite(value) ? value : 60));
};
const buildBreakReminderPanel = () => {
  const current = readBreakReminderMinutes();
  const choices = [15, 30, 45, 60, 90, 120, 180];
  return `<div class="setting-panel" data-panel="breakReminder" hidden><label class="layout-control"><span>Напоминать каждые</span><select data-break-reminder-minutes>${choices.map((minutes) => `<option value="${minutes}"${minutes === current ? " selected" : ""}>${minutes} мин</option>`).join("")}</select></label><p class="panel-note">Считается только время, когда видео воспроизводится в активной вкладке.</p></div>`;
};
const whatsNewVersion = GM_info?.script?.version || "1.0.2";
const whatsNewKeys = [
  "breakReminder", "dedupeVideos", "commentSearch", "playerStats", "channelPlaybackProfiles",
  "hideLivePremieres", "keywordFilter", "watchTimeStats", "hideWatchedVideos",
  "subtitleStyle", "bookmarkMoments", "watchLaterTags", "filterRecommendations",
];
const hasUnreadNews = () => localStorage.getItem("rt-whats-new-seen") !== whatsNewVersion;
const buildWhatsNewPanel = () => {
  const entries = whatsNewKeys.map((key) => {
    const feature = a[key];
    if (!feature) return "";
    const group = featureGroup(feature);
    const section = groupMeta[group]?.title || group;
    return `<button type="button" class="whats-new-item" data-news-feature="${escapeHTML(key)}"><span class="whats-new-copy"><b>${escapeHTML(feature.name)}</b><small>Раздел: ${escapeHTML(section)}</small><span>${escapeHTML(featureDescription(key, feature))}</span></span><span class="whats-new-go">Перейти ↗</span></button>`;
  }).join("");
  return `<section class="whats-new-panel" data-whats-new-panel hidden aria-label="Что нового"><header class="whats-new-header"><div><h2>Что нового</h2><p>Новые функции L1beTube ${escapeHTML(whatsNewVersion)}</p></div><button type="button" class="news-close-button" data-news-close aria-label="Закрыть список новинок">×</button></header><div class="whats-new-list">${entries}</div><p class="whats-new-footer">Нажми «Перейти», чтобы открыть раздел функции и изменить её состояние.</p></section>`;
};
const parseReleaseVersion = (value) => {
  const match = String(value || "").trim().match(/^v?(\d+(?:\.\d+){0,2})(?:[-+].*)?$/i);
  return match ? match[1].split(".").map(Number) : null;
};
const compareReleaseVersions = (left, right) => {
  const leftParts = parseReleaseVersion(left);
  const rightParts = parseReleaseVersion(right);
  if (!leftParts || !rightParts) return null;
  for (let index = 0; index < 3; index++) {
    const difference = (leftParts[index] || 0) - (rightParts[index] || 0);
    if (difference) return Math.sign(difference);
  }
  return 0;
};
const requestLatestRelease = () => new Promise((resolve, reject) => {
  if (typeof GM_xmlhttpRequest !== "function") {
    reject(new Error("GM_xmlhttpRequest недоступен"));
    return;
  }
  try {
    GM_xmlhttpRequest({
      method: "GET",
      url: "https://api.github.com/repos/L1beras/L1beTube/releases/latest",
      headers: { Accept: "application/vnd.github+json" },
      timeout: 15000,
      onload: (response) => {
        const statusCode = Number(response.status) || 0;
        if (statusCode >= 200 && statusCode < 300) {
          resolve(response.responseText || "");
        } else {
          reject(new Error(`GitHub ответил HTTP ${statusCode}`));
        }
      },
      onerror: () => reject(new Error("Сетевая ошибка при запросе к GitHub")),
      ontimeout: () => reject(new Error("Истекло время ожидания ответа GitHub")),
      onabort: () => reject(new Error("Запрос к GitHub отменён")),
    });
  } catch (error) {
    reject(error);
  }
});
const checkForUpdates = async () => {
  const button = menu?.root.querySelector("[data-check-updates]");
  const status = menu?.root.querySelector("[data-update-status]");
  const releaseLink = menu?.root.querySelector("[data-release-link]");
  if (!button || button.disabled) return;
  button.disabled = true;
  button.textContent = "Проверяю…";
  if (status) status.textContent = "Связываюсь с GitHub…";
  if (releaseLink) releaseLink.hidden = true;
  try {
    const responseText = await requestLatestRelease();
    let release;
    try {
      release = JSON.parse(responseText);
    } catch (error) {
      throw new Error(`GitHub вернул некорректный ответ: ${error.message}`);
    }
    const latestVersion = release?.tag_name;
    const installedVersion = GM_info?.script?.version || "1.0.2";
    const comparison = compareReleaseVersions(latestVersion, installedVersion);
    if (comparison === null) throw new Error("Не удалось определить версию установленного скрипта или релиза.");
    if (status) {
      status.textContent = comparison > 0
        ? `Доступно обновление: ${latestVersion}`
        : `Установлена последняя версия (${installedVersion}).`;
    }
    if (releaseLink) releaseLink.hidden = false;
  } catch (error) {
    console.warn("[L1beTube] не удалось проверить обновления", error);
    if (status) status.textContent = `Проверка не удалась: ${error.message || "ошибка запроса"}`;
    if (releaseLink) releaseLink.hidden = false;
  } finally {
    button.disabled = false;
    button.textContent = "Проверить обновления";
  }
};
const refreshWatchStatsPanel = () => {
  if (!menu) return;
  const stats = readWatchTimeStats();
  const today = Number(stats[dateKeyAtOffset(0)]) || 0;
  const week = Array.from({ length: 7 }, (_, index) => Number(stats[dateKeyAtOffset(index)]) || 0).reduce((sum, value) => sum + value, 0);
  const todayValue = menu.root.querySelector('[data-watch-stat="today"]');
  const weekValue = menu.root.querySelector('[data-watch-stat="week"]');
  if (todayValue) todayValue.textContent = formatWatchDuration(today);
  if (weekValue) weekValue.textContent = formatWatchDuration(week);
};
const refreshLibraryPanels = () => {
  if (!menu) return;
  const later = menu.root.querySelector("[data-watch-later-list]");
  if (later) later.innerHTML = renderWatchLaterItems();
  const bookmarks = menu.root.querySelector("[data-video-bookmarks-list]");
  if (bookmarks) bookmarks.innerHTML = renderVideoBookmarks();
  const blocked = menu.root.querySelector("[data-blocked-channel-list]");
  if (blocked) {
    const channels = readBlockedChannels();
    blocked.innerHTML = channels.length ? channels.map((item, index) =>
      `<div class="managed-entry"><span>${escapeHTML(item.name || item.url)}</span><button type="button" class="subtle-button" data-channel-unblock="${index}">Разрешить</button></div>`
    ).join("") : `<p class="panel-note">Заблокированных каналов нет. Нажми «Скрыть» рядом с каналом в ленте.</p>`;
  }
};
const buildFeatureCard = ([key, feature]) => {
  const group = featureGroup(feature);
  const hasPanel = ["preferredQuality", "colorTheme", "studioLayout", "chooseFont", "theme", "filterRecommendations", "watchLaterTags", "bookmarkMoments", "subtitleStyle", "watchTimeStats", "keywordFilter", "channelPlaybackProfiles", "breakReminder"].includes(key);
  const on = !!n[key]?.enabled;
  const blockedByClassic = !!n.classicYouTube?.enabled && CLASSIC_VISUAL_KEYS.includes(key);
  const runtime = featureRuntimeStatus[key];
  const description = featureDescription(key, feature);
  const safeName = escapeHTML(feature.name || key);
  return `<article class="feature-card" data-feature="${escapeHTML(key)}" data-group="${escapeHTML(group)}" data-search="${escapeHTML((safeName + " " + description + " " + group).toLowerCase())}">
    <div class="feature-icon" aria-hidden="true">${featureIcons[key] || groupIcon(group)}</div>
    <div class="feature-copy"><div class="feature-title">${safeName}</div><div class="feature-description">${escapeHTML(description)}</div><div class="feature-state ${runtime?.state === "error" ? "is-error" : on && runtime?.state !== "off" ? "is-on" : ""}" data-state title="${escapeHTML(runtime?.message || (on ? "Функция включена" : "Функция выключена"))}">${runtime?.state === "error" ? "Ошибка запуска" : on ? "Включено" : "Выключено"}</div></div>
    <div class="feature-controls">${hasPanel ? `<button type="button" class="configure-button" data-configure="${escapeHTML(key)}" aria-expanded="false">${key === "chooseFont" ? "Выбрать" : key === "theme" ? "Выбрать тему" : "Настроить"}</button>` : ""}<button type="button" class="switch${on ? " is-on" : ""}" data-toggle="${escapeHTML(key)}" role="switch" aria-checked="${on}" aria-label="${on ? "Выключить" : "Включить"}: ${safeName}" ${blockedByClassic ? "disabled" : ""}><span></span></button></div>
    ${key === "preferredQuality" ? buildQualityPanel() : key === "colorTheme" ? buildColorPanel() : key === "studioLayout" ? buildLayoutPanel() : key === "chooseFont" ? buildFontPanel() : key === "theme" ? buildThemePanel() : key === "filterRecommendations" ? buildRecommendationPanel() : key === "watchLaterTags" ? buildWatchLaterPanel() : key === "bookmarkMoments" ? buildBookmarksPanel() : key === "subtitleStyle" ? buildSubtitlePanel() : key === "watchTimeStats" ? buildWatchStatsPanel() : key === "keywordFilter" ? buildKeywordFilterPanel() : key === "channelPlaybackProfiles" ? buildChannelPlaybackProfilesPanel() : key === "breakReminder" ? buildBreakReminderPanel() : ""}
  </article>`;
};
const buildMenu = () => {
  const features = Object.entries(a).sort(([, left], [, right]) =>
    featureCollator.compare(left.name || "", right.name || "")
  );
  const featuresByGroup = new Map(groupList.map((group) => [group, []]));
  for (const entry of features) {
    const group = featureGroup(entry[1]);
    if (!featuresByGroup.has(group)) featuresByGroup.set(group, []);
    featuresByGroup.get(group).push(entry);
  }
  const total = features.length;
  const enabled = features.filter(([key]) => !!n[key]?.enabled).length;
  const nav = [{ id: "all", title: "Все функции", icon: "⌘", count: total }].concat(groupList.map((group) => ({ id: group, title: groupMeta[group]?.title || group, icon: groupIcon(group), count: featuresByGroup.get(group)?.length || 0 })));
  const navHTML = nav.map((item, index) => `<button type="button" class="nav-item${index === 0 ? " active" : ""}" data-category="${escapeHTML(item.id)}"><span class="nav-icon">${item.icon}</span><span class="nav-title">${escapeHTML(item.title)}</span><span class="nav-count">${item.count}</span></button>`).join("");
  const sectionHTML = groupList.map((group) => {
    const meta = groupMeta[group] || { title: group, subtitle: "Настройки" };
    const items = featuresByGroup.get(group) || [];
    return `<section class="settings-section" data-section="${escapeHTML(group)}"><div class="section-heading"><div><div class="section-title">${escapeHTML(meta.title)}</div><div class="section-subtitle">${escapeHTML(meta.subtitle || "Настройки")}</div></div><span class="section-count">${items.length} функций</span></div><div class="feature-grid">${items.map(buildFeatureCard).join("")}</div></section>`;
  }).join("");
  const statusFilters = [
    { id: "all", title: "Все" },
    { id: "enabled", title: "Включены" },
    { id: "disabled", title: "Выключены" },
    { id: "errors", title: "С ошибками" },
  ];
  const statusFiltersHTML = statusFilters.map((filter, index) =>
    `<button type="button" class="status-filter${index === 0 ? " active" : ""}" data-status-filter="${filter.id}" aria-pressed="${index === 0}">${filter.title}<span data-filter-count="${filter.id}">${filter.id === "all" ? total : filter.id === "enabled" ? enabled : filter.id === "disabled" ? total - enabled : 0}</span></button>`
  ).join("");
  const themeToggleLabel = `Переключить на ${menuTheme === "dark" ? "светлую" : "тёмную"} тему`;
  const html = `<div class="backdrop"><section class="app-window f2-control-center${menuTheme === "dark" ? " theme-dark" : ""}" role="dialog" aria-modal="true" aria-label="Настройки L1beTube">
    <header class="topbar"><div class="brand-mark">L1</div><div class="brand-text"><div class="brand-name">L1beTube <span>НАСТРОЙКИ</span></div><div class="brand-caption">Управление функциями YouTube</div></div><div class="topbar-spacer"></div><div class="active-summary"><span class="summary-dot"></span><span data-enabled-count>${enabled}</span><span>из ${total} включено</span></div><button type="button" class="whats-new-button" data-whats-new aria-label="Что нового" aria-expanded="false" title="Что нового"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg><span class="notification-badge"${hasUnreadNews() ? "" : " hidden"} data-news-badge>!</span></button><button type="button" class="theme-toggle" data-menu-theme-toggle aria-label="${themeToggleLabel}" aria-pressed="${menuTheme === "dark"}" title="${themeToggleLabel}"><span data-menu-theme-icon aria-hidden="true">${menuTheme === "dark" ? "☀" : "☾"}</span></button><button type="button" class="close-button" data-close aria-label="Закрыть настройки">×</button></header>
    ${buildWhatsNewPanel()}
    <div class="app-body"><main class="main-content"><div class="content-heading"><div><div class="eyebrow">ПАНЕЛЬ УПРАВЛЕНИЯ · YOUTUBE</div><h1 data-page-title>Все функции</h1><p data-page-subtitle>Выбери раздел и настрой YouTube под себя.</p></div><div class="content-mark" aria-hidden="true">✦</div></div>
    <div class="toolbar"><label class="search-box"><span class="search-icon" aria-hidden="true">⌕</span><input id="rt-search" type="search" aria-label="Поиск по функциям" placeholder="Поиск по названию или описанию…" autocomplete="off"><kbd>Ctrl K</kbd></label><div class="toolbar-actions"><button type="button" class="subtle-button update-check-button" data-check-updates>Проверить обновления</button><span class="update-status" data-update-status role="status" aria-live="polite"></span><a class="release-link" data-release-link href="https://github.com/L1beras/L1beTube/releases/latest" target="_blank" rel="noopener noreferrer" hidden>Открыть релизы ↗</a><button type="button" class="subtle-button classic-quick" data-classic-quick>${n.classicYouTube?.enabled ? "Вернуть стандартное оформление" : "Классический YouTube"}</button><div class="toolbar-hint"><span class="save-indicator" aria-hidden="true"></span> Автосохранение · <span data-runtime-hint>Ошибок запуска нет</span></div><button type="button" class="retry-button" data-retry-failed hidden>Повторить запуск</button></div></div>
    <nav class="category-bar" aria-label="Разделы настроек">${navHTML}</nav>
    <div class="status-filters" role="group" aria-label="Фильтр функций по состоянию"><span class="status-filters-label">СТАТУС</span>${statusFiltersHTML}</div>
    <div class="results-empty" hidden>Ничего не найдено. Попробуй другое название.</div>${sectionHTML}
    <footer class="footer"><span>L1beTube ${escapeHTML(GM_info?.script?.version || "1.0.2")}</span><span><kbd>Esc</kbd> — закрыть · <kbd>F2</kbd> — открыть меню · <kbd>Ctrl K</kbd> — поиск</span><a href="https://returnyoutubedislike.com" target="_blank" rel="noopener noreferrer">Источник данных дизлайков ↗</a></footer></main></div>
  </section></div>`;
  const host = document.createElement("div");
  host.id = "rt-settings-host";
  host.hidden = false;
  for (const eventName of ["click", "keydown", "keyup", "keypress"]) {
    host.addEventListener(eventName, (event) => {
      if (eventName !== "keydown" || !["F2", "Escape"].includes(event.key)) {
        event.stopPropagation();
      }
    });
  }
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = asTrustedHTML(`<style>
    :host{position:fixed;inset:0;z-index:2147483647;color-scheme:dark;font-family:Inter,Roboto,Arial,sans-serif}
    *{box-sizing:border-box}button,input{font:inherit}button{color:inherit}
    .backdrop{position:fixed;inset:0;display:grid;place-items:center;padding:22px;background:rgba(4,7,14,.76);backdrop-filter:blur(12px);animation:fade .16s ease-out}
    @keyframes fade{from{opacity:0}to{opacity:1}}
    .app-window{width:min(1280px,calc(100vw - 28px));height:min(900px,calc(100dvh - 28px));min-height:460px;display:flex;flex-direction:column;overflow:hidden;border:1px solid rgba(164,190,255,.15);border-radius:20px;background:#0f0f0f;box-shadow:0 32px 100px rgba(0,0,0,.62),0 0 0 1px rgba(255,255,255,.025);animation:rise .2s cubic-bezier(.2,.8,.2,1)}
    @keyframes rise{from{opacity:0;transform:translateY(8px) scale(.99)}to{opacity:1;transform:none}}
    .topbar{height:76px;flex:none;display:flex;align-items:center;gap:13px;padding:0 22px;background:linear-gradient(100deg,#1c1c1c,#171717 52%,#1b1b1b);border-bottom:1px solid rgba(255,255,255,.075)}
    .brand-mark{width:42px;height:42px;display:grid;place-items:center;border-radius:13px;background:linear-gradient(145deg,var(--rt-accent,#ff0033),color-mix(in srgb,var(--rt-accent,#ff0033),#111 28%));box-shadow:0 7px 23px rgba(82,135,255,.27);font-weight:900;font-size:15px;letter-spacing:-.7px;color:#fff}
    .brand-name{font-size:17px;font-weight:800;letter-spacing:.1px;color:#f4f7ff}.brand-name span{margin-left:5px;color:#72aaff;font-size:9px;letter-spacing:1.4px;vertical-align:2px}.brand-caption{margin-top:3px;color:#8794aa;font-size:12px}
    .topbar-spacer{flex:1}.active-summary{display:flex;align-items:center;gap:7px;padding:8px 12px;border:1px solid rgba(255,255,255,.08);border-radius:20px;background:rgba(255,255,255,.035);color:#aebbd0;font-size:11px;white-space:nowrap}.summary-dot{width:7px;height:7px;border-radius:50%;background:#56d6a0;box-shadow:0 0 10px rgba(86,214,160,.45)}
    .close-button{width:36px;height:36px;border:1px solid rgba(255,255,255,.09);border-radius:11px;background:rgba(255,255,255,.045);color:#aeb8c9;font-size:23px;line-height:1;cursor:pointer;transition:.15s}.close-button:hover{background:rgba(255,92,112,.15);border-color:rgba(255,92,112,.25);color:#ff8794}
    .app-body{display:grid;grid-template-columns:218px minmax(0,1fr);flex:1;min-height:0}.sidebar{display:flex;flex-direction:column;gap:6px;padding:22px 13px;background:#111111;border-right:1px solid rgba(255,255,255,.065)}.sidebar-label{padding:0 11px 9px;color:#697a94;font-size:9px;font-weight:800;letter-spacing:1.6px}
     .nav-item{width:100%;height:46px;display:flex;align-items:center;gap:11px;padding:0 10px;border:1px solid transparent;border-radius:10px;background:transparent;text-align:left;color:#99a7bb;font-size:13px;cursor:pointer;transition:background .15s,color .15s,border .15s}.nav-item:hover{background:rgba(255,255,255,.045);color:#e1e9f8}.nav-item.active{background:linear-gradient(100deg,rgba(255,0,51,.14),rgba(255,0,51,.045));border-color:rgba(255,70,95,.18);color:#f6e5e8}.nav-icon{width:22px;text-align:center;font-size:16px;color:#82b4ff}.nav-title{flex:1}.nav-count{min-width:20px;text-align:right;font-size:10px;color:#6e809b}
    .sidebar-tip{display:flex;align-items:center;gap:10px;margin-top:auto;padding:12px 10px;border:1px solid rgba(255,255,255,.065);border-radius:12px;background:rgba(255,255,255,.025)}.tip-symbol{font-size:18px;color:#74aaff}.sidebar-tip b,.sidebar-tip span{display:block}.sidebar-tip b{font-size:10px;color:#b9c5d8}.sidebar-tip span{margin-top:3px;font-size:9px;color:#71819a}
    .main-content{min-width:0;overflow:auto;padding:26px 30px 18px;scrollbar-color:#34455e transparent;scrollbar-width:thin}.content-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:21px}.eyebrow{color:#71a9ff;font-size:9px;font-weight:800;letter-spacing:1.7px}.content-heading h1{margin:7px 0 5px;color:#f2f6ff;font-size:25px;line-height:1.2;font-weight:750;letter-spacing:-.6px}.content-heading p{margin:0;color:#8492a8;font-size:12px;line-height:1.5}.content-mark{width:48px;height:48px;display:grid;place-items:center;border-radius:15px;background:radial-gradient(circle at 30% 25%,rgba(108,169,255,.25),rgba(72,111,200,.06));border:1px solid rgba(113,169,255,.14);color:#83b7ff;font-size:22px}
    .toolbar{display:flex;align-items:center;gap:14px;margin-bottom:20px}.search-box{height:42px;max-width:460px;flex:1;display:flex;align-items:center;gap:10px;padding:0 12px;border:1px solid rgba(255,255,255,.085);border-radius:11px;background:#181818;color:#a1a1a1}.search-box:focus-within{border-color:rgba(107,166,255,.55);box-shadow:0 0 0 3px rgba(85,143,245,.1)}.search-icon{font-size:21px;line-height:1;color:#83a8df}.search-box input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:#eaf1ff;font-size:12px}.search-box input::placeholder{color:#687991}.search-box kbd{font-size:9px;color:#77869c;white-space:nowrap}
    .status-filters{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:-8px 0 18px}.status-filters-label{margin-right:3px;color:#71819a;font-size:9px;font-weight:800;letter-spacing:1px}.status-filter{display:inline-flex;align-items:center;gap:7px;padding:7px 10px;border:1px solid rgba(255,255,255,.075);border-radius:8px;background:rgba(255,255,255,.025);color:#9aa8bd;font-size:10px;cursor:pointer;transition:background .15s,border-color .15s,color .15s}.status-filter:hover{background:rgba(255,255,255,.07);color:#e2eaf7}.status-filter.active{border-color:rgba(255,70,95,.28);background:rgba(255,0,51,.1);color:#ffb0bb}.status-filter span{min-width:15px;color:#75859d;text-align:center;font-size:9px;font-variant-numeric:tabular-nums}.status-filter.active span{color:#ff9baa}.toolbar-hint{font-size:11px;color:#8291a8}
    .settings-section{margin:0 0 26px}.settings-section[hidden]{display:none}.section-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:11px}.section-title{font-size:14px;font-weight:750;color:#e0e9f8}.section-subtitle{margin-top:4px;color:#8594aa;font-size:11px}.section-count{padding:5px 8px;border-radius:7px;background:rgba(255,255,255,.04);color:#71829b;font-size:9px}
    .feature-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;align-items:start;align-content:start;grid-auto-rows:min-content}.feature-card{align-self:start;height:max-content;min-width:0;display:grid;grid-template-columns:35px minmax(0,1fr) auto;align-items:center;column-gap:11px;padding:13px 13px 12px;border:1px solid rgba(255,255,255,.065);border-radius:13px;background:linear-gradient(140deg,#1d1d1d,#181818);transition:border-color .15s,background .15s,transform .15s}.feature-card:hover{border-color:rgba(121,166,240,.2);background:linear-gradient(140deg,#252525,#1b1b1b);transform:translateY(-1px)}.feature-icon{width:34px;height:34px;display:grid;place-items:center;border:1px solid rgba(111,159,235,.13);border-radius:10px;background:rgba(255,0,51,.08);color:#ff667f;font-size:16px}.feature-copy{min-width:0}.feature-title{overflow:hidden;color:#e4ecfa;font-size:13px;font-weight:700;text-overflow:ellipsis;white-space:nowrap}.feature-description{margin-top:5px;color:#9aa8bd;font-size:11px;line-height:1.5}.feature-state{margin-top:7px;color:#8594aa;font-size:10px}.feature-state.is-on{color:#62d5a5}.feature-state.is-error{color:#ff8794}.feature-controls{display:flex;align-items:center;gap:7px}.switch{width:38px;height:22px;position:relative;flex:none;padding:0;border:1px solid rgba(255,255,255,.1);border-radius:20px;background:#303b4d;cursor:pointer;transition:background .16s,border-color .16s}.switch span{position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#b4c0d0;box-shadow:0 1px 3px rgba(0,0,0,.28);transition:transform .16s,background .16s}.switch.is-on{background:var(--rt-accent,#d92343);border-color:var(--rt-accent,#f04b65)}.switch.is-on span{transform:translateX(16px);background:#fff}
    .configure-button,.subtle-button{padding:7px 10px;border:1px solid rgba(255,255,255,.09);border-radius:8px;background:rgba(255,255,255,.045);color:var(--rt-accent,#a8c9ff);font-size:11px;cursor:pointer}.configure-button:hover,.subtle-button:hover{background:rgba(92,147,240,.13);border-color:rgba(92,147,240,.25)}.setting-panel{grid-column:1/-1;align-self:start;justify-self:stretch;width:100%;min-width:0;margin-top:3px;padding:12px;border:1px solid rgba(111,159,235,.13);border-radius:10px;background:rgba(7,12,21,.36)}.setting-panel[hidden]{display:none}.quality-panel{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.choice-label{margin-bottom:7px;color:#8294af;font-size:9px;font-weight:700;letter-spacing:.7px;text-transform:uppercase}.choice-list{display:flex;flex-wrap:wrap;gap:5px}.choice{padding:7px 10px;border:1px solid rgba(255,255,255,.08);border-radius:7px;background:rgba(255,255,255,.04);color:#aab8cc;font-size:11px;cursor:pointer}.choice:hover{border-color:rgba(117,169,255,.3);color:#e2edff}.choice.selected{border-color:rgba(101,164,255,.55);background:rgba(76,139,239,.2);color:#cfe2ff}.panel-note{grid-column:1/-1;margin:0;color:#73839b;font-size:9px}.palette-heading{margin:0 0 9px;color:#899bb4;font-size:10px;font-weight:800;letter-spacing:1.2px}.palette-heading-spaced{margin-top:19px}.preset-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.preset-button{min-width:0;display:flex;align-items:center;gap:8px;padding:9px 10px;border:1px solid rgba(255,255,255,.09);border-radius:9px;background:rgba(255,255,255,.035);color:#c6d2e3;font-size:11px;text-align:left;cursor:pointer;transition:background .15s,border-color .15s}.preset-button:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2)}.preset-swatch{width:22px;height:22px;flex:none;border:2px solid rgba(255,255,255,.22);border-radius:7px;background:linear-gradient(135deg,var(--preset-a) 0 50%,var(--preset-b) 50% 100%)}.color-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px 12px;margin-bottom:12px}.color-field{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;padding:7px 8px;border:1px solid rgba(255,255,255,.07);border-radius:8px;background:rgba(255,255,255,.025);color:#aab8cc;font-size:11px}.color-field span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.color-field input{width:34px;height:28px;flex:none;padding:1px;border:1px solid rgba(255,255,255,.15);border-radius:7px;background:#1a2535;cursor:pointer}.palette-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.palette-note{color:#7d8da5;font-size:10px}.footer{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding-top:14px;border-top:1px solid rgba(255,255,255,.06);color:#65758b;font-size:9px}.footer span:nth-child(2){flex:1}.footer a{color:#84b5ff;text-decoration:none}.footer a:hover{text-decoration:underline}.footer kbd{padding:2px 5px;border:1px solid rgba(255,255,255,.1);border-radius:4px;color:#aab7ca;font-size:9px}.results-empty{padding:32px 12px;text-align:center;color:#8b9bb3;font-size:12px}.results-empty[hidden]{display:none}
    @media(max-width:850px){.app-window{width:min(760px,calc(100vw - 20px))}.app-body{grid-template-columns:176px minmax(0,1fr)}.main-content{padding:23px 20px 16px}.feature-grid{grid-template-columns:1fr}.color-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.preset-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.quality-panel{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:600px){.backdrop{padding:7px}.app-window{width:100%;height:calc(100dvh - 14px);min-height:0;border-radius:15px}.topbar{height:64px;padding:0 13px}.brand-mark{width:36px;height:36px}.active-summary{padding:7px 9px;font-size:9px}.app-body{display:flex;flex-direction:column}.sidebar{flex-direction:row;gap:5px;padding:8px;border-right:0;border-bottom:1px solid rgba(255,255,255,.065);overflow:auto}.sidebar-label,.sidebar-tip{display:none}.nav-item{width:auto;min-width:max-content;height:35px;padding:0 9px;font-size:10px}.nav-count{display:none}.nav-icon{font-size:13px}.main-content{padding:18px 13px 13px}.content-heading h1{font-size:21px}.content-mark{width:39px;height:39px}.toolbar{display:block}.search-box{max-width:none}.toolbar-hint{margin-top:7px}.status-filters{margin-top:-10px}.status-filters-label{flex-basis:100%}.feature-grid{grid-template-columns:1fr}.color-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.preset-grid{grid-template-columns:1fr}.footer{gap:8px}.footer span:nth-child(2){flex-basis:100%;order:3}}
    /* L1beTube Studio: improved card spacing and control states */
    .feature-card{padding:15px 15px 14px;border-radius:14px;min-height:112px}
    .feature-icon{width:38px;height:38px;border-radius:11px;font-size:18px}
    .section-title{font-size:15px}
    .section-count{font-size:10px}
    .eyebrow{font-size:10px}
    .content-heading p{font-size:13px}
    .search-box{height:45px}
    .search-box input{font-size:13px}
    .active-summary{font-size:12px}
    .nav-count{font-size:11px}
    .feature-controls{gap:9px}
    .switch{width:42px;height:24px}
    .switch span{width:16px;height:16px}
    .switch.is-on span{transform:translateX(18px)}
    .feature-state.is-error{color:#ff8794}
    button:focus-visible,input:focus-visible{outline:2px solid #ff405d!important;outline-offset:2px!important}
    .toolbar-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .retry-button{padding:9px 11px;border:1px solid rgba(255,75,98,.24);border-radius:9px;background:rgba(255,45,75,.08);color:#ff9aaa;font-size:10px;cursor:pointer}
    .retry-button:hover{background:rgba(255,45,75,.16)}
    .switch:disabled{opacity:.32;cursor:not-allowed;filter:grayscale(1)}
    .classic-quick{white-space:nowrap;background:rgba(255,72,94,.12);border-color:rgba(255,72,94,.24);color:#ff9baa}
    .classic-quick:hover{background:rgba(255,72,94,.2)}
    .layout-controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 18px}
    .layout-control{display:block;min-width:0;padding:10px 11px;border:1px solid rgba(255,255,255,.07);border-radius:10px;background:rgba(255,255,255,.025);color:#b4c0d2}
    .layout-control-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:9px;font-size:11px}
    .layout-control output{color:#ff9aaa;font-variant-numeric:tabular-nums;font-weight:700;white-space:nowrap}
    .layout-control input[type=range]{width:100%;accent-color:var(--rt-accent,#ff465d);cursor:pointer}
    .layout-panel{display:block}
    .layout-panel[hidden]{display:none}
    .font-choice-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
    .font-choice{min-width:0;display:flex;align-items:center;gap:10px;padding:11px 12px;border:1px solid rgba(255,255,255,.09);border-radius:10px;background:rgba(255,255,255,.035);color:#e2eaf7;text-align:left;cursor:pointer;transition:background .15s,border-color .15s}
    .font-choice:hover{background:rgba(255,255,255,.08);border-color:rgba(116,169,255,.3)}
    .font-choice.selected{border-color:rgba(94,206,159,.6);background:rgba(72,185,139,.11)}
    .font-preview{width:43px;height:43px;flex:none;display:grid;place-items:center;border:1px solid rgba(255,255,255,.08);border-radius:9px;background:rgba(0,0,0,.15);font-size:23px;font-weight:600}
    .font-choice-copy{min-width:0;display:flex;flex-direction:column;gap:4px}.font-choice-copy b{font-size:12px}.font-choice-copy small{color:#8e9db2;font-size:9px;line-height:1.35}.font-check{margin-left:auto;color:#60d4a0;opacity:0}.font-choice.selected .font-check{opacity:1}
    .theme-picker-panel .preset-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
    @media(max-width:850px){.font-choice-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.theme-picker-panel .preset-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:600px){.font-choice-grid{grid-template-columns:1fr}}
    .import-palette-label{display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
    @media(max-width:650px){.layout-controls{grid-template-columns:1fr}.toolbar-actions{align-items:flex-start}.classic-quick{white-space:normal}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
    /* F2 Studio redesign */
    :host{--rt-ui-bg:#10141c;--rt-ui-surface:#171d27;--rt-ui-raised:#1d2531;--rt-ui-border:#2b3442;--rt-ui-text:#f2f5f9;--rt-ui-muted:#9ba8b8;--rt-ui-accent:var(--rt-accent,#ff465d);color:var(--rt-ui-text);font-family:Inter,Roboto,"Segoe UI",Arial,sans-serif}
    .backdrop{padding:18px;background:rgba(5,8,13,.78);backdrop-filter:blur(16px)}
    .app-window{width:min(1200px,calc(100vw - 32px));height:min(880px,calc(100dvh - 32px));min-height:0;border:1px solid var(--rt-ui-border);border-radius:18px;background:var(--rt-ui-bg);box-shadow:0 28px 90px rgba(0,0,0,.58),0 0 0 1px rgba(255,255,255,.025);animation:rise .18s ease-out}
    .topbar{height:72px;padding:0 22px;background:#141a23;border-bottom:1px solid var(--rt-ui-border)}
    .brand-mark{width:38px;height:38px;border-radius:12px;background:var(--rt-ui-accent);box-shadow:0 5px 16px color-mix(in srgb,var(--rt-ui-accent),transparent 72%);font-size:14px}
    .brand-name{color:var(--rt-ui-text);font-size:16px}.brand-name span{color:var(--rt-ui-accent);font-size:9px;letter-spacing:1.1px}.brand-caption{color:var(--rt-ui-muted);font-size:11px}
    .active-summary{gap:8px;padding:8px 11px;border-color:var(--rt-ui-border);background:#1b222d;color:#d4dce6;font-size:11px}
    .summary-dot{width:8px;height:8px;background:#50d49a;box-shadow:0 0 0 3px rgba(80,212,154,.12)}
    .close-button{width:34px;height:34px;border-color:var(--rt-ui-border);border-radius:10px;background:#1b222d;color:#aab5c3;font-size:20px}
    .close-button:hover{background:rgba(255,70,93,.13);border-color:rgba(255,70,93,.4);color:#ff8794}
    .app-body{grid-template-columns:224px minmax(0,1fr)}
    .sidebar{gap:5px;padding:20px 12px;background:#121720;border-right:1px solid var(--rt-ui-border)}
    .sidebar-label{padding:0 11px 8px;color:#778598;font-size:10px;letter-spacing:1.2px}
    .nav-item{position:relative;height:43px;gap:10px;padding:0 10px;border-radius:9px;color:#adb8c6;font-size:12px}
    .nav-item:hover{background:var(--rt-ui-raised);color:var(--rt-ui-text)}
    .nav-item.active{border-color:rgba(255,70,93,.2);background:rgba(255,70,93,.1);color:#fff}
    .nav-item.active::before{position:absolute;left:0;top:9px;bottom:9px;width:3px;border-radius:0 3px 3px 0;background:var(--rt-ui-accent);content:""}
    .nav-icon{color:#a7b3c2;font-size:15px}.nav-item.active .nav-icon{color:var(--rt-ui-accent)}
    .nav-count{min-width:24px;padding:3px 6px;border-radius:6px;background:rgba(255,255,255,.055);color:#93a0b0;font-size:10px}
    .sidebar-tip{padding:11px 10px;border-color:var(--rt-ui-border);background:#171d27}
    .tip-symbol{color:var(--rt-ui-accent)}.sidebar-tip b{color:#d8e0e9}.sidebar-tip span{color:#8794a5}
    .main-content{padding:25px 28px 18px;background:radial-gradient(ellipse at 70% 0%,rgba(255,70,93,.045),transparent 42%),var(--rt-ui-bg);scrollbar-color:#3a4657 transparent}
    .content-heading{margin-bottom:20px}
    .eyebrow{color:var(--rt-ui-accent);font-size:10px;letter-spacing:1.35px}
    .content-heading h1{margin:8px 0 6px;color:var(--rt-ui-text);font-size:26px;letter-spacing:-.4px}
    .content-heading p{max-width:620px;color:var(--rt-ui-muted);font-size:12px}
    .content-mark{width:42px;height:42px;border-color:rgba(255,70,93,.22);background:rgba(255,70,93,.08);color:var(--rt-ui-accent);font-size:20px}
    .toolbar{display:grid;grid-template-columns:minmax(220px,1fr) auto;align-items:center;gap:12px;margin-bottom:15px}
    .search-box{height:44px;max-width:none;gap:9px;padding:0 13px;border:1px solid var(--rt-ui-border);border-radius:10px;background:var(--rt-ui-surface);color:#b9c4d2}
    .search-box:focus-within{border-color:color-mix(in srgb,var(--rt-ui-accent),white 10%);box-shadow:0 0 0 3px color-mix(in srgb,var(--rt-ui-accent),transparent 86%)}
    .search-icon{color:#a8b4c3;font-size:20px}
    .search-box input{color:var(--rt-ui-text);font-size:12px}.search-box input::placeholder{color:#7d8999}
    .search-box kbd{padding:3px 6px;border:1px solid #343e4c;border-radius:5px;background:#1c2430;color:#a5b0be;font-size:9px}
    .toolbar-actions{justify-content:flex-end;gap:9px}
    .toolbar-hint{display:flex;align-items:center;gap:5px;color:#9aa7b6;font-size:10px}
    .save-indicator{width:7px;height:7px;border-radius:50%;background:#50d49a}
    .subtle-button,.configure-button{padding:8px 11px;border:1px solid #354050;border-radius:8px;background:#1b232e;color:#dce4ed;font-size:11px;font-weight:600;transition:background .15s,border-color .15s,color .15s}
    .subtle-button:hover,.configure-button:hover{border-color:#647187;background:#242e3b;color:white}
    .classic-quick{border-color:rgba(255,70,93,.32);background:rgba(255,70,93,.1);color:#ffacb7}
    .classic-quick:hover{border-color:rgba(255,70,93,.55);background:rgba(255,70,93,.17);color:#ffd7dc}
    .retry-button{padding:8px 10px;border:1px solid rgba(255,106,120,.35);border-radius:8px;background:rgba(255,70,93,.12);color:#ffadb5;font-size:10px}
    .retry-button:hover{background:rgba(255,70,93,.2)}
    .status-filters{gap:7px;margin:0 0 20px;padding:10px 0 13px;border-bottom:1px solid rgba(255,255,255,.07)}
    .status-filters-label{margin-right:4px;color:#7f8c9d;font-size:9px;letter-spacing:1.1px}
    .status-filter{gap:7px;padding:7px 10px;border-color:transparent;border-radius:7px;background:transparent;color:#a7b2c0;font-size:10px}
    .status-filter:hover{background:#1a222d;color:#eef2f6}
    .status-filter.active{border-color:rgba(255,70,93,.25);background:rgba(255,70,93,.11);color:#ffc0c7}
    .status-filter span{min-width:18px;padding:2px 4px;border-radius:5px;background:rgba(255,255,255,.06);color:#a0adbc;font-size:9px}
    .status-filter.active span{background:rgba(255,70,93,.16);color:#ffc0c7}
    .settings-section{margin:0 0 27px}
    .section-heading{margin-bottom:12px}
    .section-title{color:#e8edf3;font-size:15px;font-weight:700}
    .section-subtitle{margin-top:3px;color:#8996a6;font-size:10px}
    .section-count{padding:5px 8px;border:1px solid #2b3441;border-radius:6px;background:#171d27;color:#9aa6b5;font-size:9px}
    .feature-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:stretch}
    .feature-card{min-height:124px;grid-template-columns:38px minmax(0,1fr) auto;column-gap:11px;padding:14px;border:1px solid #29323f;border-radius:11px;background:var(--rt-ui-surface);box-shadow:0 2px 8px rgba(0,0,0,.12);transition:border-color .15s,background .15s,box-shadow .15s}
    .feature-card[hidden]{display:none!important}
    .feature-card:hover{transform:none;border-color:#465366;background:var(--rt-ui-raised);box-shadow:0 5px 15px rgba(0,0,0,.2)}
    .feature-icon{width:36px;height:36px;border-color:rgba(255,70,93,.19);border-radius:10px;background:rgba(255,70,93,.09);color:#ff7688;font-size:17px}
    .feature-title{color:#eef2f6;font-size:12px;font-weight:700;white-space:normal;line-height:1.4}
    .feature-description{margin-top:4px;color:#9aa6b5;font-size:10px;line-height:1.45}
    .feature-state{display:inline-flex;align-items:center;gap:6px;margin-top:8px;color:#98a4b2;font-size:9px}
    .feature-state::before{width:6px;height:6px;flex:none;border-radius:50%;background:#7d8998;content:""}
    .feature-state.is-on{color:#72d9ad}.feature-state.is-on::before{background:#50d49a}
    .feature-state.is-error{color:#ff929d}.feature-state.is-error::before{background:#ff6577}
    .feature-controls{gap:7px}
    .configure-button{padding:7px 9px;font-size:10px}
    .switch{width:40px;height:23px;border-color:#465160;background:#343e4c}
    .switch span{top:3px;left:3px;width:15px;height:15px}
    .switch.is-on{border-color:var(--rt-ui-accent);background:var(--rt-ui-accent)}
    .switch.is-on span{transform:translateX(16px)}
    .switch:disabled{opacity:.42}
    .setting-panel{margin-top:2px;padding:15px;border-color:#303a48;border-radius:10px;background:#111720}
    .palette-heading{color:#aeb9c7;font-size:9px;letter-spacing:1px}
    .palette-heading-spaced{margin-top:17px}
    .panel-note{color:#8794a4;font-size:10px;line-height:1.5}
    .quality-panel{gap:12px}
    .choice-label{color:#9ba8b7}
    .choice,.preset-button,.font-choice{border-color:#303a48;border-radius:8px;background:#171e28;color:#d5dde6}
    .choice:hover,.preset-button:hover,.font-choice:hover{border-color:#59677a;background:#202a37}
    .choice.selected,.font-choice.selected{border-color:rgba(255,70,93,.5);background:rgba(255,70,93,.12);color:#ffd6db}
    .preset-grid{gap:8px}
    .preset-button{font-size:10px}
    .preset-swatch{border-color:rgba(255,255,255,.25)}
    .color-grid{gap:8px}
    .color-field,.layout-control{border-color:#2b3542;border-radius:8px;background:#171e28;color:#c0cad6}
    .color-field input{border-color:#3b4655;background:#10151d}
    .palette-actions{gap:8px}
    .palette-note{color:#8e9baa;font-size:9px}
    .layout-control-head{font-size:10px}
    .layout-control output{color:#ff9eaa}
    .font-choice.selected{background:rgba(255,70,93,.1)}
    .font-preview{border-color:#303a48;background:#111720}
    .theme-picker-panel .preset-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
    .results-empty{margin:10px 0 20px;padding:28px 16px;border:1px dashed #354050;border-radius:10px;background:#141a23;color:#a9b5c3;font-size:12px}
    .footer{gap:12px;padding-top:13px;border-color:#29323e;color:#8794a4;font-size:9px}
    .footer a{color:#ff9eaa}.footer kbd{border-color:#3b4655;background:#171e28;color:#c1cad5}
    button:focus-visible,input:focus-visible{outline:2px solid var(--rt-ui-accent)!important;outline-offset:2px!important}
    @media(max-width:980px){
      .app-window{width:min(900px,calc(100vw - 24px))}
      .app-body{grid-template-columns:190px minmax(0,1fr)}
      .main-content{padding:22px 20px 16px}
      .toolbar{grid-template-columns:minmax(0,1fr)}
      .toolbar-actions{justify-content:flex-start}
      .feature-grid{grid-template-columns:1fr}
    }
    @media(max-width:650px){
      .backdrop{padding:7px}
      .app-window{width:100%;height:calc(100dvh - 14px);min-height:0;border-radius:14px}
      .topbar{height:60px;gap:9px;padding:0 11px}
      .brand-mark{width:34px;height:34px;border-radius:10px}
      .brand-name{font-size:14px}.brand-name span{font-size:8px}
      .brand-caption{font-size:9px}
      .active-summary{gap:5px;padding:6px 8px;font-size:9px}
      .close-button{width:31px;height:31px}
      .app-body{display:flex;flex:1;flex-direction:column;min-height:0}
      .sidebar{flex:none;flex-direction:row;gap:5px;padding:7px;border-right:0;border-bottom:1px solid var(--rt-ui-border);overflow-x:auto;overflow-y:hidden;scrollbar-width:none}
      .sidebar::-webkit-scrollbar{display:none}
      .sidebar-label,.sidebar-tip{display:none}
      .nav-item{width:auto;min-width:max-content;height:34px;padding:0 9px;font-size:10px}
      .nav-item.active::before{top:auto;right:9px;bottom:0;left:9px;width:auto;height:2px;border-radius:2px 2px 0 0}
      .nav-icon{width:auto;font-size:12px}
      .nav-count{display:inline-block;min-width:18px;padding:2px 4px;font-size:9px}
      .main-content{flex:1;min-height:0;padding:17px 12px 12px}
      .content-heading{margin-bottom:14px}
      .content-heading h1{font-size:21px}
      .content-heading p{font-size:11px}
      .content-mark{width:34px;height:34px}
      .toolbar{display:grid;gap:9px;margin-bottom:12px}
      .search-box{height:42px}
      .toolbar-actions{justify-content:flex-start;gap:7px}
      .toolbar-hint{flex-basis:100%;font-size:9px}
      .classic-quick{white-space:normal}
      .status-filters{gap:5px;margin-bottom:15px;padding:8px 0 10px}
      .status-filters-label{flex-basis:100%}
      .status-filter{padding:6px 8px;font-size:9px}
      .feature-grid{grid-template-columns:1fr;gap:8px}
      .feature-card{min-height:112px;padding:12px;grid-template-columns:34px minmax(0,1fr) auto;column-gap:9px}
      .feature-icon{width:32px;height:32px;font-size:15px}
      .feature-title{font-size:11px}
      .feature-description{font-size:9px}
      .feature-controls{gap:5px}
      .configure-button{padding:6px 7px;font-size:9px}
      .switch{width:36px;height:22px}
      .switch span{width:14px;height:14px}
      .switch.is-on span{transform:translateX(14px)}
      .setting-panel{padding:11px}
      .quality-panel{grid-template-columns:repeat(2,minmax(0,1fr))}
      .color-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .preset-grid,.theme-picker-panel .preset-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .layout-controls{grid-template-columns:1fr}
      .font-choice-grid{grid-template-columns:1fr}
      .footer{gap:8px}
      .footer span:nth-child(2){flex-basis:100%;order:3}
    }
    /* F2 Bright: high-contrast light surfaces and stronger typography */
    :host{--rt-ui-bg:#f4f7ff;--rt-ui-surface:#fff;--rt-ui-raised:#edf2ff;--rt-ui-border:#cbd6eb;--rt-ui-text:#152442;--rt-ui-muted:#52627d;--rt-ui-accent:#4d49f5;color:var(--rt-ui-text);color-scheme:light;font-family:Inter,Roboto,"Segoe UI",Arial,sans-serif}
    .backdrop{background:rgba(22,35,67,.48);backdrop-filter:blur(13px)}
    .app-window{border:2px solid #fff;border-radius:20px;background:var(--rt-ui-bg);box-shadow:0 30px 90px rgba(22,35,67,.32),0 0 0 1px rgba(61,82,130,.12)}
    .topbar{background:linear-gradient(105deg,#fff 0%,#f0f3ff 58%,#fdf0ff 100%);border-bottom:2px solid #dfe6f5}
    .brand-mark{background:linear-gradient(140deg,#385cff,#a638ed);box-shadow:0 7px 20px rgba(78,75,245,.32);color:#fff}
    .brand-name{color:#152442;font-weight:900}.brand-name span{color:#7441e8;font-weight:900}.brand-caption{color:#53647f;font-weight:600}
    .active-summary{border-color:#bcebd4;background:#e8fff3;color:#17603e;font-weight:800}
    .summary-dot{background:#10b76b;box-shadow:0 0 0 4px rgba(16,183,107,.13)}
    .close-button{border-color:#d3dced;background:#fff;color:#40516d;font-weight:800}
    .close-button:hover{border-color:#ff8ca3;background:#fff0f3;color:#c51d47}
    .app-body{grid-template-columns:224px minmax(0,1fr)}
    .sidebar{background:#edf2ff;border-right:1px solid #d1dbee}
    .sidebar-label{color:#5d6e8a;font-weight:900}
    .nav-item{color:#3c4e6d;font-weight:700}
    .nav-item:hover{background:#e0e8ff;color:#1b2c4b}
    .nav-item.active{border-color:transparent;background:linear-gradient(100deg,#435cf5,#8049ee);color:#fff;box-shadow:0 5px 13px rgba(79,78,225,.2)}
    .nav-item.active::before{display:none}
    .nav-icon{color:#7045e8}.nav-item.active .nav-icon{color:#fff}
    .nav-count{background:#dce5fb;color:#435575;font-weight:800}.nav-item.active .nav-count{background:rgba(255,255,255,.2);color:#fff}
    .sidebar-tip{border-color:#d4def0;background:#fff}
    .tip-symbol{color:#6448ec}.sidebar-tip b{color:#263957;font-size:11px;font-weight:900}.sidebar-tip span{color:#5a6c88;font-weight:600}
    .main-content{background:radial-gradient(ellipse at 80% 0%,rgba(126,79,238,.1),transparent 42%),var(--rt-ui-bg);scrollbar-color:#b4c2df transparent}
    .eyebrow{color:#6344e9;font-weight:900}
    .content-heading h1{color:#152442;font-size:29px;font-weight:900;letter-spacing:-.7px}
    .content-heading p{color:#536580;font-size:13px;font-weight:600}
    .content-mark{border-color:#d7c8ff;background:linear-gradient(145deg,#f0eaff,#ffe9f4);color:#7040e7}
    .search-box{border:2px solid #d3ddf0;background:#fff;color:#415372}
    .search-box:focus-within{border-color:#6452f4;box-shadow:0 0 0 4px rgba(100,82,244,.14)}
    .search-icon{color:#6049eb}
    .search-box input{color:#182a49;font-weight:600}.search-box input::placeholder{color:#7786a0}
    .search-box kbd{border-color:#d8e0ef;background:#f3f6fc;color:#52627d;font-weight:800}
    .toolbar-hint{color:#536580;font-weight:700}
    .save-indicator{background:#10b76b;box-shadow:0 0 0 3px rgba(16,183,107,.12)}
    .subtle-button,.configure-button{border:1px solid #cbd6eb;background:#fff;color:#4339d5;font-weight:800}
    .subtle-button:hover,.configure-button:hover{border-color:#7463f5;background:#f0edff;color:#3225b5}
    .classic-quick{border-color:#e6b9f4;background:#fff0ff;color:#9226b4}
    .classic-quick:hover{border-color:#cf7fe7;background:#fce4ff;color:#751495}
    .retry-button{border-color:#f1a4b2;background:#fff0f3;color:#b51e43;font-weight:800}
    .retry-button:hover{background:#ffe0e7}
    .status-filters{border-color:#dbe3f1}
    .status-filters-label{color:#5b6d88;font-weight:900}
    .status-filter{border-color:#d7dfef;background:#fff;color:#465977;font-weight:800}
    .status-filter:hover{background:#edf1ff;color:#243757}
    .status-filter.active{border-color:#9e8cf8;background:#eeeaff;color:#462bc1}
    .status-filter span{background:#edf1f8;color:#52647f;font-weight:800}
    .status-filter.active span{background:#ddd5ff;color:#462bc1}
    .section-title{color:#1b2c4a;font-size:16px;font-weight:900}
    .section-subtitle{color:#596b86;font-weight:600}
    .section-count{border:1px solid #d7dfef;background:#fff;color:#4e607d;font-weight:800}
    .feature-grid{align-items:stretch}
    .feature-card{border:1px solid #d4deef;border-radius:14px;background:#fff;box-shadow:0 3px 10px rgba(38,59,101,.07)}
    .feature-card:hover{border-color:#8e83f5;background:#fff;box-shadow:0 8px 20px rgba(67,74,177,.13)}
    .feature-icon{border-color:#ffd98b;background:linear-gradient(145deg,#fff4d8,#ffe9b2);color:#a95900}
    .feature-title{color:#182a49;font-size:14px;font-weight:900;line-height:1.4}
    .feature-description{color:#4d5f7b;font-size:12px;font-weight:600;line-height:1.55}
    .feature-state{color:#596b85;font-size:10px;font-weight:700}
    .feature-state::before{background:#8998af}
    .feature-state.is-on{color:#087548;font-weight:900}.feature-state.is-on::before{background:#0bab67}
    .feature-state.is-error{color:#b51e43;font-weight:900}.feature-state.is-error::before{background:#e33057}
    .switch{border-color:#9baac2;background:#b8c5d9}
    .switch span{background:#fff;box-shadow:0 1px 4px rgba(20,35,64,.25)}
    .switch.is-on{border-color:#4d49f5;background:linear-gradient(100deg,#3b65f5,#8a42e8)}
    .switch:disabled{opacity:.5}
    .setting-panel{border-color:#d2dcf0;background:#edf2ff}
    .palette-heading{color:#334967;font-weight:900}
    .choice-label{color:#526580;font-weight:900}
    .choice,.preset-button,.font-choice{border-color:#d3dced;background:#fff;color:#314663;font-weight:700}
    .choice:hover,.preset-button:hover,.font-choice:hover{border-color:#8d82ee;background:#f5f2ff;color:#3724b7}
    .choice.selected,.font-choice.selected{border-color:#7868eb;background:#eae6ff;color:#3826b4;font-weight:900}
    .panel-note,.palette-note{color:#536580;font-weight:600}
    .preset-swatch{border-color:#fff;box-shadow:0 0 0 1px #cbd6eb}
    .color-field,.layout-control{border-color:#d4deef;background:#fff;color:#344968;font-weight:700}
    .color-field input{border-color:#c5d1e5;background:#f4f7fc}
    .layout-control output{color:#5e3dd7;font-weight:900}
    .layout-control input[type=range]{accent-color:#6049eb}
    .font-preview{border-color:#d4deef;background:#fff;color:#263957}
    .results-empty{border-color:#bac8df;background:#fff;color:#4b5e7a;font-weight:700}
    .footer{border-color:#d7dfef;color:#536580;font-weight:600}
    .footer a{color:#583bd7;font-weight:800}.footer kbd{border-color:#cbd6e8;background:#fff;color:#334967;font-weight:800}
    button:focus-visible,input:focus-visible{outline:3px solid #6049eb!important;outline-offset:3px!important}
    .theme-toggle{width:36px;height:36px;flex:none;display:grid;place-items:center;border:1px solid #cbd6eb;border-radius:11px;background:#fff;color:#4d42d9;cursor:pointer;transition:background .15s,border-color .15s,transform .15s}
    .theme-toggle:hover{transform:translateY(-1px);border-color:#887af0;background:#f0edff}
    .theme-toggle span{font-size:20px;line-height:1}
    .app-window.theme-dark{color-scheme:dark;background:#141a26;border-color:#364258;color:#edf2fc}
    .app-window.theme-dark .topbar{background:linear-gradient(105deg,#1d2738,#182131 58%,#241c34);border-color:#344158}
    .app-window.theme-dark .brand-name{color:#f2f5fc}.app-window.theme-dark .brand-name span{color:#b69aff}.app-window.theme-dark .brand-caption{color:#a6b3c8}
    .app-window.theme-dark .active-summary{border-color:#285c48;background:#153a2c;color:#b8f4d7}
    .app-window.theme-dark .summary-dot{background:#45d49a;box-shadow:0 0 0 4px rgba(69,212,154,.12)}
    .app-window.theme-dark .theme-toggle{border-color:#45536b;background:#222d40;color:#ffe08a}
    .app-window.theme-dark .theme-toggle:hover{border-color:#8c78d8;background:#302a49}
    .app-window.theme-dark .close-button{border-color:#45536b;background:#222d40;color:#d4dced}
    .app-window.theme-dark .close-button:hover{border-color:#a8425b;background:#3a202c;color:#ff9daf}
    .app-window.theme-dark .sidebar{background:#111824;border-color:#303c50}
    .app-window.theme-dark .sidebar-label{color:#95a4bb}
    .app-window.theme-dark .nav-item{color:#bac6d8}
    .app-window.theme-dark .nav-item:hover{background:#202b3d;color:#fff}
    .app-window.theme-dark .nav-item.active{background:linear-gradient(100deg,#4b5ff0,#8149da);color:#fff;box-shadow:0 5px 13px rgba(75,84,210,.25)}
    .app-window.theme-dark .nav-icon{color:#b69aff}.app-window.theme-dark .nav-item.active .nav-icon{color:#fff}
    .app-window.theme-dark .nav-count{background:#273348;color:#bfcbdd}.app-window.theme-dark .nav-item.active .nav-count{background:rgba(255,255,255,.2);color:#fff}
    .app-window.theme-dark .sidebar-tip{border-color:#303c50;background:#192333}
    .app-window.theme-dark .tip-symbol{color:#b69aff}.app-window.theme-dark .sidebar-tip b{color:#e5ebf5}.app-window.theme-dark .sidebar-tip span{color:#a5b2c7}
    .app-window.theme-dark .main-content{background:radial-gradient(ellipse at 80% 0%,rgba(132,82,238,.12),transparent 42%),#141a26;scrollbar-color:#48566d transparent}
    .app-window.theme-dark .eyebrow{color:#b69aff}
    .app-window.theme-dark .content-heading h1{color:#f2f5fc}
    .app-window.theme-dark .content-heading p{color:#a6b3c8}
    .app-window.theme-dark .content-mark{border-color:#554382;background:linear-gradient(145deg,#30284b,#3a263f);color:#c1a8ff}
    .app-window.theme-dark .search-box{border-color:#3a465b;background:#1a2332;color:#d5deed}
    .app-window.theme-dark .search-box:focus-within{border-color:#9c85f5;box-shadow:0 0 0 4px rgba(156,133,245,.14)}
    .app-window.theme-dark .search-icon{color:#b69aff}
    .app-window.theme-dark .search-box input{color:#f0f4fc}.app-window.theme-dark .search-box input::placeholder{color:#8f9db3}
    .app-window.theme-dark .search-box kbd{border-color:#3b4960;background:#222d40;color:#b8c5d9}
    .app-window.theme-dark .toolbar-hint{color:#a9b5c8}
    .app-window.theme-dark .subtle-button,.app-window.theme-dark .configure-button{border-color:#45536b;background:#222d40;color:#d3c7ff}
    .app-window.theme-dark .subtle-button:hover,.app-window.theme-dark .configure-button:hover{border-color:#8f7be1;background:#302a49;color:#fff}
    .app-window.theme-dark .classic-quick{border-color:#704080;background:#382541;color:#f0baff}
    .app-window.theme-dark .classic-quick:hover{border-color:#a45db6;background:#4b2d57;color:#ffe0ff}
    .app-window.theme-dark .retry-button{border-color:#884154;background:#3b202d;color:#ffb5c2}
    .app-window.theme-dark .retry-button:hover{background:#512635}
    .app-window.theme-dark .status-filters{border-color:#303c50}
    .app-window.theme-dark .status-filters-label{color:#a0aec3}
    .app-window.theme-dark .status-filter{border-color:#354157;background:#1b2534;color:#c0cadd}
    .app-window.theme-dark .status-filter:hover{background:#273348;color:#fff}
    .app-window.theme-dark .status-filter.active{border-color:#7567bd;background:#332b50;color:#e0d6ff}
    .app-window.theme-dark .status-filter span{background:#273348;color:#bdc9dc}
    .app-window.theme-dark .status-filter.active span{background:#493b70;color:#eee7ff}
    .app-window.theme-dark .section-title{color:#e8edf7}
    .app-window.theme-dark .section-subtitle{color:#a3b0c4}
    .app-window.theme-dark .section-count{border-color:#354157;background:#1b2534;color:#b5c1d4}
    .app-window.theme-dark .feature-card{border-color:#354157;background:#1a2332;box-shadow:0 3px 10px rgba(0,0,0,.16)}
    .app-window.theme-dark .feature-card:hover{border-color:#7465bc;background:#202b3d;box-shadow:0 8px 20px rgba(0,0,0,.25)}
    .app-window.theme-dark .feature-icon{border-color:#775729;background:linear-gradient(145deg,#3b3020,#47341c);color:#ffd27a}
    .app-window.theme-dark .feature-title{color:#edf2fc}
    .app-window.theme-dark .feature-description{color:#b2bfd2}
    .app-window.theme-dark .feature-state{color:#aab7ca}
    .app-window.theme-dark .feature-state::before{background:#7f8da3}
    .app-window.theme-dark .feature-state.is-on{color:#84e0b5}.app-window.theme-dark .feature-state.is-on::before{background:#48d294}
    .app-window.theme-dark .feature-state.is-error{color:#ff9daf}.app-window.theme-dark .feature-state.is-error::before{background:#ff617f}
    .app-window.theme-dark .switch{border-color:#54627a;background:#3b475c}
    .app-window.theme-dark .switch.is-on{border-color:#8170ee;background:linear-gradient(100deg,#526df5,#9250e7)}
    .app-window.theme-dark .setting-panel{border-color:#39465c;background:#151e2b}
    .app-window.theme-dark .palette-heading{color:#c3cee0}
    .app-window.theme-dark .choice-label{color:#aab7ca}
    .app-window.theme-dark .choice,.app-window.theme-dark .preset-button,.app-window.theme-dark .font-choice{border-color:#3a475c;background:#202a3a;color:#d8e1ef}
    .app-window.theme-dark .choice:hover,.app-window.theme-dark .preset-button:hover,.app-window.theme-dark .font-choice:hover{border-color:#8272db;background:#302b47;color:#fff}
    .app-window.theme-dark .choice.selected,.app-window.theme-dark .font-choice.selected{border-color:#9481f4;background:#3a315a;color:#f0eaff}
    .app-window.theme-dark .panel-note,.app-window.theme-dark .palette-note{color:#a0aec2}
    .app-window.theme-dark .preset-swatch{border-color:#65728a;box-shadow:none}
    .app-window.theme-dark .color-field,.app-window.theme-dark .layout-control{border-color:#38455a;background:#202a3a;color:#d1dbea}
    .app-window.theme-dark .color-field input{border-color:#526078;background:#182131}
    .app-window.theme-dark .layout-control output{color:#c3a9ff}
    .app-window.theme-dark .font-preview{border-color:#3a475c;background:#151e2b;color:#e2e9f4}
    .app-window.theme-dark .results-empty{border-color:#48566d;background:#192333;color:#c0cadd}
    .app-window.theme-dark .footer{border-color:#303c50;color:#a0aec2}
    .app-window.theme-dark .footer a{color:#c1a8ff}.app-window.theme-dark .footer kbd{border-color:#45536b;background:#202a3a;color:#d0dbea}
    .app-window.theme-dark button:focus-visible,.app-window.theme-dark input:focus-visible{outline-color:#b69aff!important}
    @media(max-width:650px){
      .topbar{gap:7px}
      .active-summary{gap:4px;padding:5px 7px;font-size:8px}
      .theme-toggle{width:31px;height:31px;border-radius:9px}
      .content-heading h1{font-size:22px}
      .content-heading p{font-size:11px}
      .feature-title{font-size:12px}
      .feature-description{font-size:10px}
      .status-filter{font-size:9px}
    }
    @media(max-width:430px){.active-summary{display:none}}
    /* F2 Control Center: horizontal navigation and full-width feature rows */
    .f2-control-center{width:min(1440px,calc(100vw - 40px));height:min(960px,calc(100dvh - 40px));border:1px solid #dfe6f2;border-radius:26px;background:#f4f7fc;box-shadow:0 32px 100px rgba(20,38,72,.28),0 0 0 1px rgba(255,255,255,.7)}
    .f2-control-center .topbar{height:74px;flex:none;padding:0 28px;background:#fff;border-bottom:1px solid #e0e6f0}
    .f2-control-center .brand-mark{width:39px;height:39px;border-radius:13px;background:linear-gradient(145deg,#425df5,#9c43e7);box-shadow:0 7px 18px rgba(86,77,220,.25);font-size:14px}
    .f2-control-center .brand-name{color:#162542;font-size:16px;font-weight:900}.f2-control-center .brand-name span{color:#6550df}
    .f2-control-center .brand-caption{color:#65748c;font-size:11px;font-weight:600}
    .f2-control-center .topbar-spacer{flex:1}
    .f2-control-center .active-summary{padding:8px 12px;border:1px solid #ccebdc;border-radius:11px;background:#effbf4;color:#17623e;font-size:11px;font-weight:800}
    .f2-control-center .summary-dot{background:#12a96a;box-shadow:0 0 0 3px rgba(18,169,106,.13)}
    .f2-control-center .theme-toggle,.f2-control-center .close-button{width:36px;height:36px;border:1px solid #d9e1ee;border-radius:11px;background:#f8faff;color:#425675}
    .f2-control-center .theme-toggle{color:#5546d9}.f2-control-center .theme-toggle:hover{border-color:#9c8ff1;background:#f0edff}
    .f2-control-center .close-button:hover{border-color:#f0a2b3;background:#fff0f3;color:#b91e43}
    .f2-control-center .app-body{display:flex;flex:1;flex-direction:column;min-height:0}
    .f2-control-center .main-content{flex:1;min-height:0;overflow:auto;padding:28px 42px 22px;background:radial-gradient(ellipse at 82% 0%,rgba(98,89,230,.07),transparent 40%),#f4f7fc;scrollbar-color:#b9c5d8 transparent}
    .f2-control-center .content-heading{margin-bottom:20px}
    .f2-control-center .eyebrow{color:#614bdb;font-size:10px;font-weight:900;letter-spacing:1.55px}
    .f2-control-center .content-heading h1{margin:7px 0 5px;color:#142340;font-size:30px;font-weight:900;letter-spacing:-.7px}
    .f2-control-center .content-heading p{color:#586982;font-size:13px;font-weight:600}
    .f2-control-center .content-mark{width:46px;height:46px;border:1px solid #d9d3ff;border-radius:15px;background:linear-gradient(145deg,#ebeaff,#faeaff);color:#6745dc}
    .f2-control-center .toolbar{display:grid;grid-template-columns:minmax(240px,1fr) auto;align-items:center;gap:12px;margin-bottom:16px}
    .f2-control-center .search-box{height:45px;max-width:none;border:1px solid #d7dfed;border-radius:13px;background:#fff;color:#4e607a}
    .f2-control-center .search-box:focus-within{border-color:#7060e8;box-shadow:0 0 0 4px rgba(112,96,232,.12)}
    .f2-control-center .search-icon{color:#6451df}
    .f2-control-center .search-box input{color:#172845;font-size:13px;font-weight:600}
    .f2-control-center .search-box input::placeholder{color:#8491a6}
    .f2-control-center .search-box kbd{padding:3px 6px;border:1px solid #dce3ee;border-radius:6px;background:#f5f7fb;color:#65748b;font-weight:800}
    .f2-control-center .toolbar-actions{display:flex;align-items:center;justify-content:flex-end;gap:9px;flex-wrap:wrap}
    .f2-control-center .toolbar-hint{color:#566983;font-size:10px;font-weight:700}
    .f2-control-center .subtle-button,.f2-control-center .configure-button{border:1px solid #d5deed;border-radius:9px;background:#fff;color:#4b3bce;font-weight:800}
    .f2-control-center .subtle-button:hover,.f2-control-center .configure-button:hover{border-color:#9285ed;background:#f2efff;color:#3928b5}
    .f2-control-center .classic-quick{border-color:#e4c4ef;background:#fff5ff;color:#8428a0}
    .f2-control-center .retry-button{border-color:#f0b2bd;background:#fff3f5;color:#b51e43;font-weight:800}
    .f2-control-center .category-bar{display:flex;align-items:center;gap:8px;overflow-x:auto;padding:4px 1px 15px;border-bottom:1px solid #dfe5ef;scrollbar-width:thin;scrollbar-color:#c4cde0 transparent}
    .f2-control-center .category-bar .nav-item{width:auto;min-width:max-content;height:40px;flex:0 0 auto;gap:8px;padding:0 13px;border:1px solid #dce3ef;border-radius:11px;background:#fff;color:#465974;font-size:12px;font-weight:800}
    .f2-control-center .category-bar .nav-item:hover{border-color:#bfc9dc;background:#f7f8ff;color:#253956}
    .f2-control-center .category-bar .nav-item.active{border-color:#5449d8;background:linear-gradient(105deg,#4c5ff0,#7848dc);color:#fff;box-shadow:0 4px 12px rgba(78,79,207,.2)}
    .f2-control-center .category-bar .nav-item.active::before{display:none}
    .f2-control-center .category-bar .nav-icon{width:auto;color:#6552dc;font-size:14px}
    .f2-control-center .category-bar .nav-item.active .nav-icon{color:#fff}
    .f2-control-center .category-bar .nav-count{min-width:20px;padding:3px 6px;border-radius:7px;background:#f0f2f8;color:#596b85;font-size:10px;font-weight:900}
    .f2-control-center .category-bar .nav-item.active .nav-count{background:rgba(255,255,255,.2);color:#fff}
    .f2-control-center .status-filters{gap:7px;margin:0 0 20px;padding:13px 0 14px;border-bottom:1px solid #e1e7f0}
    .f2-control-center .status-filters-label{color:#718099;font-weight:900;letter-spacing:1.2px}
    .f2-control-center .status-filter{padding:7px 11px;border:1px solid transparent;border-radius:9px;background:transparent;color:#536680;font-size:11px;font-weight:800}
    .f2-control-center .status-filter:hover{background:#e9eef8;color:#233857}
    .f2-control-center .status-filter.active{border-color:#cbc4ff;background:#eeecff;color:#4835c2}
    .f2-control-center .status-filter span{padding:2px 5px;border-radius:6px;background:#e8edf5;color:#556780;font-weight:900}
    .f2-control-center .status-filter.active span{background:#ddd8ff;color:#4734c3}
    .f2-control-center .settings-section{margin:0 0 25px}
    .f2-control-center .section-heading{margin-bottom:8px}
    .f2-control-center .section-title{color:#1b2c49;font-size:16px;font-weight:900}
    .f2-control-center .section-subtitle{color:#65758d;font-size:11px;font-weight:600}
    .f2-control-center .section-count{padding:5px 9px;border:1px solid #dce3ed;border-radius:8px;background:#fff;color:#52647e;font-size:10px;font-weight:800}
    .f2-control-center .feature-grid{width:100%;display:flex;flex-direction:column;align-items:stretch;gap:0;border-top:1px solid #dfe5ef}
    .f2-control-center .feature-card{position:relative;width:100%;align-self:stretch;min-width:0;min-height:88px;display:grid;grid-template-columns:42px minmax(0,1fr) auto;align-items:center;column-gap:15px;padding:14px 12px;border:0;border-bottom:1px solid #dfe5ef;border-radius:0;background:transparent;box-shadow:none;transition:background .15s,box-shadow .15s}
    .f2-control-center .feature-card:hover{transform:none;border-color:#d6deed;background:#fff;box-shadow:inset 3px 0 #6452e8}
    .f2-control-center .feature-icon{width:40px;height:40px;border:1px solid #dcd7ff;border-radius:13px;background:linear-gradient(145deg,#eeecff,#f9eaff);color:#5d48d9;font-size:17px}
    .f2-control-center .feature-copy{min-width:0}
    .f2-control-center .feature-title{color:#182a47;font-size:14px;font-weight:900;line-height:1.35}
    .f2-control-center .feature-description{margin-top:4px;color:#5a6c85;font-size:11px;font-weight:600;line-height:1.45}
    .f2-control-center .feature-state{display:inline-flex;align-items:center;gap:6px;margin-top:7px;padding:3px 8px;border-radius:20px;background:#edf1f7;color:#52647c;font-size:9px;font-weight:800}
    .f2-control-center .feature-state::before{width:6px;height:6px;background:#8291a7}
    .f2-control-center .feature-state.is-on{background:#e7f8ef;color:#087247}
    .f2-control-center .feature-state.is-on::before{background:#10a967}
    .f2-control-center .feature-state.is-error{background:#fff0f2;color:#b51e43}
    .f2-control-center .feature-state.is-error::before{background:#df3155}
    .f2-control-center .feature-controls{gap:8px}
    .f2-control-center .configure-button{padding:8px 11px;font-size:10px}
    .f2-control-center .switch{width:42px;height:24px;border-color:#aab7ca;background:#bbc6d8}
    .f2-control-center .switch span{top:3px;left:3px;width:16px;height:16px}
    .f2-control-center .switch.is-on{border-color:#5b54e8;background:linear-gradient(100deg,#4668f4,#8750df)}
    .f2-control-center .switch.is-on span{transform:translateX(18px)}
    .f2-control-center .setting-panel{grid-column:1/-1;width:100%;margin:4px 0 4px;padding:16px;border:1px solid #d9e1ee;border-radius:14px;background:#fff}
    .f2-control-center .choice,.f2-control-center .preset-button,.f2-control-center .font-choice{border-color:#dbe2ef;background:#f8f9fd;color:#344968}
    .f2-control-center .choice.selected,.f2-control-center .font-choice.selected{border-color:#9183ed;background:#efedff;color:#4430bd}
    .f2-control-center .color-field,.f2-control-center .layout-control{border-color:#dce3ef;background:#f8f9fd;color:#394d6b}
    .f2-control-center .results-empty{margin:12px 0 20px;padding:32px 16px;border:1px dashed #cbd5e5;border-radius:14px;background:#fff;color:#586b85;font-weight:700}
    .f2-control-center .footer{padding-top:15px;border-color:#dfe5ef;color:#687991}
    .f2-control-center .footer a{color:#5140d0;font-weight:800}
    .f2-control-center button:focus-visible,.f2-control-center input:focus-visible{outline:3px solid #6552e8!important;outline-offset:3px!important}
    .f2-control-center.theme-dark{border-color:#364258;background:#111824;color:#eef3fc}
    .f2-control-center.theme-dark .topbar{background:#172131;border-color:#303c50}
    .f2-control-center.theme-dark .brand-name{color:#f2f5fc}.f2-control-center.theme-dark .brand-name span{color:#b69aff}
    .f2-control-center.theme-dark .brand-caption{color:#a6b3c8}
    .f2-control-center.theme-dark .active-summary{border-color:#285c48;background:#153a2c;color:#b8f4d7}
    .f2-control-center.theme-dark .theme-toggle,.f2-control-center.theme-dark .close-button{border-color:#45536b;background:#222d40;color:#d4dced}
    .f2-control-center.theme-dark .theme-toggle{color:#ffe08a}.f2-control-center.theme-dark .theme-toggle:hover{border-color:#8c78d8;background:#302a49}
    .f2-control-center.theme-dark .close-button:hover{border-color:#a8425b;background:#3a202c;color:#ff9daf}
    .f2-control-center.theme-dark .main-content{background:radial-gradient(ellipse at 82% 0%,rgba(132,82,238,.12),transparent 40%),#111824;scrollbar-color:#48566d transparent}
    .f2-control-center.theme-dark .eyebrow{color:#b69aff}
    .f2-control-center.theme-dark .content-heading h1{color:#f2f5fc}
    .f2-control-center.theme-dark .content-heading p{color:#a6b3c8}
    .f2-control-center.theme-dark .content-mark{border-color:#554382;background:linear-gradient(145deg,#30284b,#3a263f);color:#c1a8ff}
    .f2-control-center.theme-dark .search-box{border-color:#3a465b;background:#1a2332;color:#d5deed}
    .f2-control-center.theme-dark .search-box:focus-within{border-color:#9c85f5;box-shadow:0 0 0 4px rgba(156,133,245,.14)}
    .f2-control-center.theme-dark .search-icon{color:#b69aff}
    .f2-control-center.theme-dark .search-box input{color:#f0f4fc}.f2-control-center.theme-dark .search-box input::placeholder{color:#8f9db3}
    .f2-control-center.theme-dark .search-box kbd{border-color:#3b4960;background:#222d40;color:#b8c5d9}
    .f2-control-center.theme-dark .toolbar-hint{color:#a9b5c8}
    .f2-control-center.theme-dark .subtle-button,.f2-control-center.theme-dark .configure-button{border-color:#45536b;background:#222d40;color:#d3c7ff}
    .f2-control-center.theme-dark .subtle-button:hover,.f2-control-center.theme-dark .configure-button:hover{border-color:#8f7be1;background:#302a49;color:#fff}
    .f2-control-center.theme-dark .classic-quick{border-color:#704080;background:#382541;color:#f0baff}
    .f2-control-center.theme-dark .retry-button{border-color:#884154;background:#3b202d;color:#ffb5c2}
    .f2-control-center.theme-dark .category-bar{border-color:#303c50;scrollbar-color:#48566d transparent}
    .f2-control-center.theme-dark .category-bar .nav-item{border-color:#354157;background:#1b2534;color:#c0cadd}
    .f2-control-center.theme-dark .category-bar .nav-item:hover{border-color:#52617a;background:#273348;color:#fff}
    .f2-control-center.theme-dark .category-bar .nav-item.active{border-color:#8170ee;background:linear-gradient(105deg,#4b5ff0,#8149da);color:#fff}
    .f2-control-center.theme-dark .category-bar .nav-icon{color:#b69aff}
    .f2-control-center.theme-dark .category-bar .nav-item.active .nav-icon{color:#fff}
    .f2-control-center.theme-dark .category-bar .nav-count{background:#273348;color:#bfcbdd}
    .f2-control-center.theme-dark .category-bar .nav-item.active .nav-count{background:rgba(255,255,255,.2);color:#fff}
    .f2-control-center.theme-dark .status-filters{border-color:#303c50}
    .f2-control-center.theme-dark .status-filters-label{color:#a0aec3}
    .f2-control-center.theme-dark .status-filter{border-color:transparent;background:transparent;color:#c0cadd}
    .f2-control-center.theme-dark .status-filter:hover{background:#202b3d;color:#fff}
    .f2-control-center.theme-dark .status-filter.active{border-color:#7567bd;background:#332b50;color:#e0d6ff}
    .f2-control-center.theme-dark .status-filter span{background:#273348;color:#bdc9dc}
    .f2-control-center.theme-dark .status-filter.active span{background:#493b70;color:#eee7ff}
    .f2-control-center.theme-dark .section-title{color:#e8edf7}
    .f2-control-center.theme-dark .section-subtitle{color:#a3b0c4}
    .f2-control-center.theme-dark .section-count{border-color:#354157;background:#1b2534;color:#b5c1d4}
    .f2-control-center.theme-dark .feature-grid,.f2-control-center.theme-dark .feature-card{border-color:#303c50}
    .f2-control-center.theme-dark .feature-card:hover{border-color:#303c50;background:#1a2332;box-shadow:inset 3px 0 #9c85f5}
    .f2-control-center.theme-dark .feature-icon{border-color:#554382;background:linear-gradient(145deg,#30284b,#3a263f);color:#c1a8ff}
    .f2-control-center.theme-dark .feature-title{color:#edf2fc}
    .f2-control-center.theme-dark .feature-description{color:#b2bfd2}
    .f2-control-center.theme-dark .feature-state{background:#273348;color:#bdc9dc}
    .f2-control-center.theme-dark .feature-state::before{background:#7f8da3}
    .f2-control-center.theme-dark .feature-state.is-on{background:#153a2c;color:#84e0b5}
    .f2-control-center.theme-dark .feature-state.is-on::before{background:#48d294}
    .f2-control-center.theme-dark .feature-state.is-error{background:#3b202d;color:#ff9daf}
    .f2-control-center.theme-dark .feature-state.is-error::before{background:#ff617f}
    .f2-control-center.theme-dark .switch{border-color:#54627a;background:#3b475c}
    .f2-control-center.theme-dark .switch.is-on{border-color:#8170ee;background:linear-gradient(100deg,#526df5,#9250e7)}
    .f2-control-center.theme-dark .setting-panel{border-color:#39465c;background:#151e2b}
    .f2-control-center.theme-dark .choice,.f2-control-center.theme-dark .preset-button,.f2-control-center.theme-dark .font-choice{border-color:#3a475c;background:#202a3a;color:#d8e1ef}
    .f2-control-center.theme-dark .choice:hover,.f2-control-center.theme-dark .preset-button:hover,.f2-control-center.theme-dark .font-choice:hover{border-color:#8272db;background:#302b47;color:#fff}
    .f2-control-center.theme-dark .choice.selected,.f2-control-center.theme-dark .font-choice.selected{border-color:#9481f4;background:#3a315a;color:#f0eaff}
    .f2-control-center.theme-dark .color-field,.f2-control-center.theme-dark .layout-control{border-color:#38455a;background:#202a3a;color:#d1dbea}
    .f2-control-center.theme-dark .color-field input{border-color:#526078;background:#182131}
    .f2-control-center.theme-dark .layout-control output{color:#c3a9ff}
    .f2-control-center.theme-dark .font-preview{border-color:#3a475c;background:#151e2b;color:#e2e9f4}
    .f2-control-center.theme-dark .results-empty{border-color:#48566d;background:#192333;color:#c0cadd}
    .f2-control-center.theme-dark .footer{border-color:#303c50;color:#a0aec2}
    .f2-control-center.theme-dark .footer a{color:#c1a8ff}.f2-control-center.theme-dark .footer kbd{border-color:#45536b;background:#202a3a;color:#d0dbea}
    .f2-control-center button:focus-visible,.f2-control-center input:focus-visible{outline-color:#6552e8!important}
    .f2-control-center.theme-dark button:focus-visible,.f2-control-center.theme-dark input:focus-visible{outline-color:#b69aff!important}
    @media(max-width:980px){
      .f2-control-center{width:calc(100vw - 24px);height:calc(100dvh - 24px)}
      .f2-control-center .main-content{padding:24px 24px 18px}
      .f2-control-center .toolbar{grid-template-columns:minmax(0,1fr)}
      .f2-control-center .toolbar-actions{justify-content:flex-start}
    }
    @media(max-width:650px){
      .f2-control-center{width:100%;height:calc(100dvh - 14px);border-radius:17px}
      .f2-control-center .topbar{height:60px;padding:0 12px}
      .f2-control-center .brand-mark{width:34px;height:34px}
      .f2-control-center .brand-caption{display:none}
      .f2-control-center .active-summary{gap:4px;padding:5px 7px;font-size:8px}
      .f2-control-center .theme-toggle,.f2-control-center .close-button{width:31px;height:31px}
      .f2-control-center .main-content{padding:19px 14px 14px}
      .f2-control-center .content-heading{margin-bottom:15px}
      .f2-control-center .content-heading h1{font-size:23px}
      .f2-control-center .content-heading p{font-size:11px}
      .f2-control-center .content-mark{width:37px;height:37px}
      .f2-control-center .toolbar{gap:8px;margin-bottom:12px}
      .f2-control-center .toolbar-actions{gap:7px}
      .f2-control-center .toolbar-hint{flex-basis:100%}
      .f2-control-center .category-bar{gap:6px;padding-bottom:11px}
      .f2-control-center .category-bar .nav-item{height:35px;padding:0 10px;font-size:10px}
      .f2-control-center .category-bar .nav-count{display:none}
      .f2-control-center .status-filters{gap:4px;margin-bottom:15px;padding:10px 0}
      .f2-control-center .status-filters-label{flex-basis:100%}
      .f2-control-center .status-filter{padding:6px 8px;font-size:9px}
      .f2-control-center .feature-card{min-height:80px;grid-template-columns:34px minmax(0,1fr) auto;column-gap:9px;padding:11px 6px}
      .f2-control-center .feature-icon{width:32px;height:32px;border-radius:10px;font-size:14px}
      .f2-control-center .feature-title{font-size:12px}
      .f2-control-center .feature-description{font-size:10px}
      .f2-control-center .feature-controls{gap:5px}
      .f2-control-center .configure-button{padding:6px 7px;font-size:9px}
      .f2-control-center .switch{width:36px;height:22px}
      .f2-control-center .switch span{width:14px;height:14px}
      .f2-control-center .switch.is-on span{transform:translateX(14px)}
      .f2-control-center .setting-panel{padding:11px}
    }
    @media(max-width:430px){
      .f2-control-center .active-summary{display:none}
      .f2-control-center .feature-card{grid-template-columns:30px minmax(0,1fr) auto;column-gap:7px}
      .f2-control-center .feature-icon{width:29px;height:29px}
      .f2-control-center .configure-button{padding:6px;font-size:8px}
      .f2-control-center .switch{width:33px}
      .f2-control-center .switch.is-on span{transform:translateX(11px)}
    }
    .f2-control-center .feature-description{color:#465873;font-size:14px;font-weight:750;line-height:1.55}
    .f2-control-center.theme-dark .feature-description{color:#c4cede}
    .f2-control-center .managed-entry{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #dfe5ef;color:#344968;font-size:12px;font-weight:700}
    .f2-control-center.theme-dark .managed-entry{border-color:#303c50;color:#d8e1ef}
    .f2-control-center .managed-entry a{min-width:0;color:inherit;text-decoration:none}
    .f2-control-center .managed-entry a:hover{text-decoration:underline}
    .f2-control-center .managed-entry a small{display:block;margin-top:3px;color:#687991;font-size:10px;font-weight:600}
    .f2-control-center.theme-dark .managed-entry a small{color:#a0aec2}
    .f2-control-center .managed-entry .subtle-button{flex:none;padding:6px 9px}
    .f2-control-center .stat-card{padding:10px 12px;border:1px solid #dce3ef;border-radius:10px;background:#f8f9fd;color:#536680;font-size:12px}
    .f2-control-center .stat-card b{display:block;margin-top:4px;color:#233857;font-size:16px}
    .f2-control-center.theme-dark .stat-card{border-color:#38455a;background:#202a3a;color:#aab7ca}
    .f2-control-center.theme-dark .stat-card b{color:#e2e9f4}
    .f2-control-center .rt-keyword-filter-input{display:block;width:100%;margin:8px 0 10px;padding:10px;border:1px solid #d4deef;border-radius:9px;background:#f8f9fd;color:#233857;font-family:inherit;font-size:13px;font-weight:600;line-height:1.5;resize:vertical}
    .f2-control-center.theme-dark .rt-keyword-filter-input{border-color:#38455a;background:#202a3a;color:#e2e9f4}
    .f2-control-center .layout-control input:not([type="range"]),.f2-control-center .layout-control select{width:100%;min-width:0;padding:8px;border:1px solid #d4deef;border-radius:8px;background:#fff;color:#233857;font-family:inherit;font-size:12px;font-weight:600}
    .f2-control-center.theme-dark .layout-control input:not([type="range"]),.f2-control-center.theme-dark .layout-control select{border-color:#526078;background:#182131;color:#e2e9f4}
    .f2-control-center{position:relative}
    .f2-control-center .whats-new-button{position:relative;width:35px;height:35px;display:grid;place-items:center;flex:none;padding:0;border:1px solid #d7dfeb;border-radius:10px;background:#fff;color:#465873;cursor:pointer}
    .f2-control-center .whats-new-button:hover{border-color:#f28b9a;background:#fff3f5;color:#d52d4a}
    .f2-control-center .whats-new-button svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    .f2-control-center .notification-badge{position:absolute;top:-5px;right:-5px;width:16px;height:16px;display:grid;place-items:center;border:2px solid #141a23;border-radius:50%;background:#e83050;color:#fff;font-size:9px;font-weight:900}
    .f2-control-center .notification-badge[hidden],.f2-control-center .whats-new-panel[hidden],.f2-control-center .release-link[hidden]{display:none!important}
    .f2-control-center .whats-new-panel{position:absolute;z-index:20;top:65px;right:62px;width:min(430px,calc(100% - 32px));max-height:min(72vh,620px);display:flex;flex-direction:column;overflow:hidden;border:1px solid #d7dfeb;border-radius:15px;background:#fff;box-shadow:0 18px 55px rgba(20,35,60,.25)}
    .f2-control-center .whats-new-header{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;padding:17px 18px 13px;border-bottom:1px solid #e4e9f1}
    .f2-control-center .whats-new-header h2{margin:0;color:#1b2c49;font-size:17px;font-weight:900}
    .f2-control-center .whats-new-header p{margin:4px 0 0;color:#718099;font-size:11px;font-weight:600}
    .f2-control-center .news-close-button{width:28px;height:28px;flex:none;padding:0;border:1px solid #dce3ed;border-radius:8px;background:#f8f9fd;color:#536680;font-size:20px;line-height:1;cursor:pointer}
    .f2-control-center .whats-new-list{min-height:0;overflow:auto;padding:5px 12px}
    .f2-control-center .whats-new-item{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 7px;border:0;border-bottom:1px solid #e8edf4;background:transparent;color:#253956;text-align:left;cursor:pointer}
    .f2-control-center .whats-new-item:hover{background:#f7f6ff}
    .f2-control-center .whats-new-copy{min-width:0;display:grid;gap:4px}
    .f2-control-center .whats-new-copy b{font-size:12px;font-weight:850}
    .f2-control-center .whats-new-copy small{color:#5d50c5;font-size:10px;font-weight:800}
    .f2-control-center .whats-new-copy span{color:#687991;font-size:10px;line-height:1.4}
    .f2-control-center .whats-new-go{flex:none;color:#5140d0;font-size:10px;font-weight:850;white-space:nowrap}
    .f2-control-center .whats-new-footer{margin:0;padding:11px 17px 14px;color:#718099;font-size:10px;line-height:1.4}
    .f2-control-center .update-status{max-width:230px;color:#52647e;font-size:10px;font-weight:700}
    .f2-control-center .release-link{color:#5140d0;font-size:10px;font-weight:850;text-decoration:none;white-space:nowrap}
    .f2-control-center .release-link:hover{text-decoration:underline}
    .f2-control-center .news-feature-highlight{background:#fff0f2!important;box-shadow:inset 4px 0 #e83050!important}
    .f2-control-center.theme-dark .whats-new-button{border-color:#45536b;background:#222d40;color:#d4dced}
    .f2-control-center.theme-dark .whats-new-button:hover{border-color:#a8425b;background:#3a202d;color:#ff9daf}
    .f2-control-center.theme-dark .notification-badge{border-color:#172131}
    .f2-control-center.theme-dark .whats-new-panel{border-color:#3a465b;background:#151e2b;box-shadow:0 18px 55px rgba(0,0,0,.5)}
    .f2-control-center.theme-dark .whats-new-header{border-color:#303c50}
    .f2-control-center.theme-dark .whats-new-header h2{color:#edf2fc}
    .f2-control-center.theme-dark .whats-new-header p,.f2-control-center.theme-dark .whats-new-footer{color:#a0aec2}
    .f2-control-center.theme-dark .news-close-button{border-color:#45536b;background:#222d40;color:#d4dced}
    .f2-control-center.theme-dark .whats-new-item{border-color:#303c50;color:#edf2fc}
    .f2-control-center.theme-dark .whats-new-item:hover{background:#202a3a}
    .f2-control-center.theme-dark .whats-new-copy small,.f2-control-center.theme-dark .whats-new-go,.f2-control-center.theme-dark .release-link{color:#c1a8ff}
    .f2-control-center.theme-dark .whats-new-copy span,.f2-control-center.theme-dark .update-status{color:#aab7ca}
    .f2-control-center.theme-dark .news-feature-highlight{background:#3b202d!important;box-shadow:inset 4px 0 #ff617f!important}
    @media(max-width:650px){.f2-control-center .whats-new-panel{top:56px;right:8px;width:min(430px,calc(100% - 16px));max-height:calc(100% - 76px)}.f2-control-center .update-status{max-width:none;flex-basis:100%}}
    @media(max-width:650px){.f2-control-center .feature-description{font-size:12.5px}}
  </style>${html}`);
  document.body.append(host);
  const featureCards = [...root.querySelectorAll(".feature-card")];
  return {
    host,
    root,
    featureCards,
    featureCardByKey: new Map(featureCards.map((card) => [card.dataset.feature, card])),
    sections: [...root.querySelectorAll(".settings-section")],
    navButtons: [...root.querySelectorAll(".nav-item")],
    statusButtons: [...root.querySelectorAll("[data-status-filter]")],
    statusFilter: "all",
  };
};
const countEnabled = () => Object.keys(a).filter((key) => !!n[key]?.enabled).length;
const refreshSummary = () => {
  if (!menu) return;
  const target = menu.root.querySelector("[data-enabled-count]");
  if (target) target.textContent = String(countEnabled());
  const filterCounts = { all: Object.keys(a).length, enabled: 0, disabled: 0, errors: 0 };
  for (const key of Object.keys(a)) {
    if (n[key]?.enabled) filterCounts.enabled++;
    else filterCounts.disabled++;
    if (featureRuntimeStatus[key]?.state === "error") filterCounts.errors++;
  }
  for (const button of menu.statusButtons) {
    const filter = button.dataset.statusFilter;
    const count = button.querySelector("[data-filter-count]");
    if (count) count.textContent = String(filterCounts[filter] || 0);
    const active = filter === menu.statusFilter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  }
  const classicQuick = menu.root.querySelector("[data-classic-quick]");
  if (classicQuick) classicQuick.textContent = n.classicYouTube?.enabled ? "Вернуть стандартное оформление" : "Классический YouTube";
  const hint = menu.root.querySelector("[data-runtime-hint]");
  if (hint) {
    const failed = Object.entries(featureRuntimeStatus).filter(([key, status]) => n[key]?.enabled && status?.state === "error");
    hint.textContent = failed.length ? `Ошибок запуска: ${failed.length}` : "Ошибок запуска нет";
    const retry = menu.root.querySelector("[data-retry-failed]");
    if (retry) retry.hidden = failed.length === 0;
  }
  applySearch();
};
const syncFeatureCards = () => {
  if (!menu) return;
  for (const [key, feature] of Object.entries(a)) {
    const card = menu.featureCardByKey.get(key);
    if (!card) continue;
    const on = !!n[key]?.enabled;
    const blocked = !!n.classicYouTube?.enabled && CLASSIC_VISUAL_KEYS.includes(key);
    const toggle = card.querySelector("[data-toggle]");
    const state = card.querySelector("[data-state]");
    toggle?.classList.toggle("is-on", on);
    toggle?.setAttribute("aria-checked", String(on));
    if (toggle) toggle.disabled = blocked;
    if (state) {
      const runtime = featureRuntimeStatus[key];
      state.textContent = blocked ? "Отключено классическим режимом" : runtime?.state === "error" ? "Ошибка запуска" : on ? "Включено" : "Выключено";
      state.classList.toggle("is-error", runtime?.state === "error");
      state.classList.toggle("is-on", on && runtime?.state !== "error" && !blocked);
      state.title = runtime?.message || (blocked ? "Выключи классический режим, чтобы включить оформление" : "");
    }
  }
};
const setFeature = (key, enabled) => {
  if (!Object.prototype.hasOwnProperty.call(a, key) || !n[key]) return;
  if (enabled && n.classicYouTube?.enabled && CLASSIC_VISUAL_KEYS.includes(key)) {
    rtToast("Сначала выключи «Классический YouTube».");
    return;
  }
  if (enabled && key === "chooseFont" && n.customFont?.enabled) {
    n.customFont.enabled = false;
    p("customFont");
  } else if (enabled && key === "customFont" && n.chooseFont?.enabled) {
    n.chooseFont.enabled = false;
    p("chooseFont");
  }
  n[key].enabled = !!enabled;
  const card = menu?.featureCardByKey.get(key);
  const toggle = card?.querySelector("[data-toggle]");
  const state = card?.querySelector("[data-state]");
  toggle?.classList.toggle("is-on", !!enabled);
  toggle?.setAttribute("aria-checked", String(!!enabled));
  toggle?.setAttribute("aria-label", `${enabled ? "Выключить" : "Включить"}: ${a[key].name}`);
  if (state) {
    state.textContent = enabled ? "Запуск…" : "Выключено";
    state.classList.toggle("is-on", false);
    state.classList.toggle("is-error", false);
  }
  const started = p(key);
  if (state) {
    const runtime = featureRuntimeStatus[key];
    state.textContent = runtime?.state === "error" ? "Ошибка запуска" : enabled ? "Включено" : "Выключено";
    state.classList.toggle("is-error", runtime?.state === "error");
    state.classList.toggle("is-on", !!enabled && started);
    if (runtime?.state === "error") state.title = runtime.message;
  }
  saveSettings();
  syncFeatureCards();
  refreshSummary();
};
const showCategory = (category) => {
  activeCategory = category;
  if (!menu) return;
  menu.navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });
  const meta = groupMeta[category];
  const title = category === "all" ? "Все функции" : meta?.title || category;
  const subtitle = category === "all" ? "Выбери нужные функции и настрой YouTube под себя." : meta?.subtitle || "Параметры раздела";
  const heading = menu.root.querySelector("[data-page-title]");
  const subheading = menu.root.querySelector("[data-page-subtitle]");
  if (heading) heading.textContent = title;
  if (subheading) subheading.textContent = subtitle;
  applySearch();
};
const applySearch = () => {
  if (!menu) return;
  const query = menu.root.querySelector("#rt-search")?.value.trim().toLocaleLowerCase("ru") || "";
  const visibleGroups = new Set();
  let visibleCards = 0;
  for (const card of menu.featureCards) {
    const key = card.dataset.feature;
    const categoryMatch = activeCategory === "all" || card.dataset.group === activeCategory;
    const queryMatch = !query || (card.dataset.search || "").includes(query);
    const statusMatch = menu.statusFilter === "all" ||
      (menu.statusFilter === "enabled" && !!n[key]?.enabled) ||
      (menu.statusFilter === "disabled" && !n[key]?.enabled) ||
      (menu.statusFilter === "errors" && featureRuntimeStatus[key]?.state === "error");
    const visible = categoryMatch && queryMatch && statusMatch;
    card.hidden = !visible;
    if (visible) {
      visibleCards++;
      visibleGroups.add(card.dataset.group);
    }
    if (!visible) {
      const panel = card.querySelector(".setting-panel");
      if (panel && !panel.hidden) {
        panel.hidden = true;
        card.querySelector("[data-configure]")?.setAttribute("aria-expanded", "false");
      }
    }
  }
  for (const section of menu.sections) section.hidden = !visibleGroups.has(section.dataset.section);
  const empty = menu.root.querySelector(".results-empty");
  if (empty) empty.hidden = visibleCards > 0;
};
const openMenu = () => {
  if (!menu) {
    menu = buildMenu();
    menu.root.addEventListener("click", (event) => {
      const target = event.target;
      const whatsNewButton = target.closest?.("[data-whats-new]");
      if (whatsNewButton) {
        const panel = menu.root.querySelector("[data-whats-new-panel]");
        if (panel) {
          panel.hidden = !panel.hidden;
          whatsNewButton.setAttribute("aria-expanded", String(!panel.hidden));
          if (!panel.hidden) {
            localStorage.setItem("rt-whats-new-seen", whatsNewVersion);
            const badge = menu.root.querySelector("[data-news-badge]");
            if (badge) badge.hidden = true;
          }
        }
        return;
      }
      const closeWhatsNew = target.closest?.("[data-news-close]");
      if (closeWhatsNew) {
        const panel = menu.root.querySelector("[data-whats-new-panel]");
        if (panel) panel.hidden = true;
        menu.root.querySelector("[data-whats-new]")?.setAttribute("aria-expanded", "false");
        return;
      }
      const newsFeature = target.closest?.("[data-news-feature]");
      if (newsFeature) {
        const key = newsFeature.dataset.newsFeature;
        const feature = a[key];
        if (!feature) return;
        const panel = menu.root.querySelector("[data-whats-new-panel]");
        if (panel) panel.hidden = true;
        menu.root.querySelector("[data-whats-new]")?.setAttribute("aria-expanded", "false");
        const searchInput = menu.root.querySelector("#rt-search");
        if (searchInput) searchInput.value = "";
        menu.statusFilter = "all";
        refreshSummary();
        showCategory(featureGroup(feature));
        const card = menu.featureCardByKey.get(key);
        card?.scrollIntoView({ behavior: "smooth", block: "center" });
        if (card) {
          card.classList.add("news-feature-highlight");
          setTimeout(() => card.classList.remove("news-feature-highlight"), 1800);
          card.querySelector("[data-toggle]")?.focus();
        }
        return;
      }
      const themeToggle = target.closest?.("[data-menu-theme-toggle]");
      if (themeToggle) {
        setMenuTheme(menuTheme === "dark" ? "light" : "dark");
        return;
      }
      const close = target.closest?.("[data-close]");
      if (close || target.classList?.contains("backdrop")) {
        closeMenu();
        return;
      }
      const nav = target.closest?.("[data-category]");
      if (nav) { showCategory(nav.dataset.category); return; }
      const statusFilter = target.closest?.("[data-status-filter]");
      if (statusFilter) {
        menu.statusFilter = statusFilter.dataset.statusFilter;
        refreshSummary();
        return;
      }
      const classicQuick = target.closest?.("[data-classic-quick]");
      if (classicQuick) { setFeature("classicYouTube", !n.classicYouTube.enabled); return; }
      const checkUpdatesButton = target.closest?.("[data-check-updates]");
      if (checkUpdatesButton) { checkForUpdates(); return; }
      const unblockChannel = target.closest?.("[data-channel-unblock]");
      if (unblockChannel) {
        const index = Number(unblockChannel.dataset.channelUnblock);
        const channels = readBlockedChannels();
        if (Number.isInteger(index) && index >= 0 && index < channels.length) {
          channels.splice(index, 1);
          localStorage.setItem("rt-blocked-channels", JSON.stringify(channels));
          if (n.filterRecommendations?.enabled) p("filterRecommendations", true);
          refreshLibraryPanels();
          rtToast("Канал удалён из фильтра");
        }
        return;
      }
      const removeLaterItem = target.closest?.("[data-watch-later-remove]");
      if (removeLaterItem) {
        const index = Number(removeLaterItem.dataset.watchLaterRemove);
        const items = readWatchLaterItems();
        if (Number.isInteger(index) && index >= 0 && index < items.length) {
          items.splice(index, 1);
          localStorage.setItem("rt-watch-later", JSON.stringify(items));
          refreshLibraryPanels();
        }
        return;
      }
      const removeVideoBookmark = target.closest?.("[data-video-bookmark-remove]");
      if (removeVideoBookmark) {
        const index = Number(removeVideoBookmark.dataset.videoBookmarkRemove);
        const items = readVideoBookmarks();
        if (Number.isInteger(index) && index >= 0 && index < items.length) {
          items.splice(index, 1);
          localStorage.setItem("rt-video-bookmarks", JSON.stringify(items));
          refreshLibraryPanels();
        }
        return;
      }
      const resetWatchStats = target.closest?.("[data-watch-stats-reset]");
      if (resetWatchStats) {
        localStorage.removeItem("rt-watch-time-stats");
        refreshWatchStatsPanel();
        rtToast("Статистика просмотра сброшена");
        return;
      }
      const saveKeywordFilter = target.closest?.("[data-keyword-filter-save]");
      if (saveKeywordFilter) {
        const input = menu.root.querySelector("#rt-keyword-filter-input");
        const terms = [...new Set((input?.value || "").split(/[\n,;]+/).map((term) => term.trim().slice(0, 80)).filter(Boolean))].slice(0, 100);
        localStorage.setItem("rt-keyword-filter", JSON.stringify(terms));
        if (!n.keywordFilter.enabled) setFeature("keywordFilter", true);
        else p("keywordFilter", true);
        rtToast(`Сохранено слов и фраз: ${terms.length}`);
        return;
      }
      const addChannelProfile = target.closest?.("[data-channel-profile-add]");
      if (addChannelProfile) {
        const pathInput = menu.root.querySelector('[data-channel-profile-field="path"]');
        const volumeInput = menu.root.querySelector('[data-channel-profile-field="volume"]');
        const speedInput = menu.root.querySelector('[data-channel-profile-field="speed"]');
        const path = normalizeChannelProfilePath(pathInput?.value);
        const volume = Number(volumeInput?.value);
        const speed = Number(speedInput?.value);
        if (!path || !Number.isFinite(volume) || volume < 0 || volume > 100 || !Number.isFinite(speed) || speed < 0.25 || speed > 2) {
          rtToast("Проверь @handle/URL, громкость 0–100 и скорость 0,25–2.");
          return;
        }
        const profiles = readChannelPlaybackProfiles().filter((profile) => profile.path !== path);
        profiles.push({ path, volume, speed });
        localStorage.setItem("rt-channel-playback-profiles", JSON.stringify(profiles.slice(-100)));
        pathInput.value = "";
        refreshChannelPlaybackProfilesPanel();
        if (!n.channelPlaybackProfiles.enabled) setFeature("channelPlaybackProfiles", true);
        else p("channelPlaybackProfiles", true);
        rtToast("Профиль канала сохранён");
        return;
      }
      const removeChannelProfile = target.closest?.("[data-channel-profile-remove]");
      if (removeChannelProfile) {
        const index = Number(removeChannelProfile.dataset.channelProfileRemove);
        const profiles = readChannelPlaybackProfiles();
        if (Number.isInteger(index) && index >= 0 && index < profiles.length) {
          profiles.splice(index, 1);
          localStorage.setItem("rt-channel-playback-profiles", JSON.stringify(profiles));
          refreshChannelPlaybackProfilesPanel();
          if (n.channelPlaybackProfiles?.enabled) p("channelPlaybackProfiles", true);
        }
        return;
      }
      const layoutPresetButton = target.closest?.("[data-layout-preset]");
      if (layoutPresetButton) {
        if (n.classicYouTube?.enabled) { rtToast("Выключи классический режим, чтобы менять сетку."); return; }
        const preset = layoutPresets[layoutPresetButton.dataset.layoutPreset];
        if (!preset) return;
        localStorage.setItem("rt-layout-settings", JSON.stringify(preset.values));
        menu.root.querySelectorAll("[data-layout-setting]").forEach((input) => { input.value = preset.values[input.dataset.layoutSetting]; });
        menu.root.querySelectorAll("[data-layout-output]").forEach((output) => { const key = output.dataset.layoutOutput; output.textContent = `${preset.values[key]} px`; });
        if (!n.studioLayout.enabled) setFeature("studioLayout", true);
        else { p("studioLayout", true); saveSettings(); }
        rtToast(`Применена сетка: ${preset.title}`);
        return;
      }
      const exportPaletteButton = target.closest?.("[data-export-palette]");
      if (exportPaletteButton) {
        const payload = { format: "l1betube-palette", version: 1, name: "Моя палитра", colors: readColors() };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url; link.download = "L1beTube-palette.json";
        document.body.append(link); link.click(); link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        rtToast("Палитра экспортирована");
        return;
      }
      const retryFailed = target.closest?.("[data-retry-failed]");
      if (retryFailed) {
        Object.keys(a).forEach((key) => {
          if (n[key]?.enabled && featureRuntimeStatus[key]?.state === "error") {
            featureRuntimeStatus[key] = null;
            p(key);
            const card = menu.root.querySelector(`[data-feature="${CSS.escape(key)}"]`);
            const state = card?.querySelector("[data-state]");
            const runtime = featureRuntimeStatus[key];
            if (state) {
              state.textContent = runtime?.state === "error" ? "Ошибка запуска" : "Включено";
              state.classList.toggle("is-error", runtime?.state === "error");
              state.classList.toggle("is-on", runtime?.state !== "error");
              state.title = runtime?.message || "Модуль инициализирован";
            }
          }
        });
        refreshSummary();
        rtToast("Повторная проверка модулей завершена");
        return;
      }
      const toggle = target.closest?.("[data-toggle]");
      if (toggle) {
        const key = toggle.dataset.toggle;
        setFeature(key, !n[key].enabled);
        return;
      }
      const configure = target.closest?.("[data-configure]");
      if (configure) {
        const card = configure.closest(".feature-card");
        const panel = card?.querySelector(".setting-panel");
        if (panel) {
          panel.hidden = !panel.hidden;
          configure.setAttribute("aria-expanded", String(!panel.hidden));
        }
        return;
      }
      const fontChoice = target.closest?.("[data-font-choice]");
      if (fontChoice) {
        const chosen = RT_FONT_OPTIONS.find((item) => item.id === fontChoice.dataset.fontChoice);
        if (!chosen) return;
        localStorage.setItem("rt-chosen-font", chosen.id);
        menu.root.querySelectorAll("[data-font-choice]").forEach((button) => button.classList.toggle("selected", button === fontChoice));
        if (!n.chooseFont.enabled) setFeature("chooseFont", true);
        else { p("chooseFont", true); saveSettings(); syncFeatureCards(); }
        rtToast("Выбран шрифт: " + chosen.name);
        return;
      }
      const themePresetButton = target.closest?.("[data-theme-preset]");
      if (themePresetButton) {
        if (n.classicYouTube?.enabled) { rtToast("Сначала выключи классический режим."); return; }
        const preset = colorPresets[themePresetButton.dataset.themePreset];
        if (!preset) return;
        localStorage.setItem("rt-colors", JSON.stringify(preset.colors));
        window.__rtColors = { ...preset.colors };
        window.dispatchEvent(new Event("l1betube:colors-changed"));
        if (!n.colorTheme.enabled) n.colorTheme.enabled = true;
        if (!n.theme.enabled) n.theme.enabled = true;
        p("colorTheme", true); p("theme", true);
        saveSettings(); syncFeatureCards(); refreshSummary();
        rtToast("Применена тема: " + preset.title);
        return;
      }
      const quality = target.closest?.("[data-quality]");
      if (quality) {
        const value = quality.dataset.quality;
        localStorage.setItem("rt-chosen-quality", value);
        window.__rtChosenQuality = value;
        menu.root.querySelectorAll("[data-quality]").forEach((button) => button.classList.toggle("selected", button === quality));
        if (!n.preferredQuality.enabled) setFeature("preferredQuality", true);
        rtToast("Качество по умолчанию: " + (value === "max" ? "Максимум" : value === "auto" ? "Авто" : value));
        return;
      }
      const savePaletteButton = target.closest?.("[data-save-palette]");
      if (savePaletteButton) {
        const suggested = `Моя тема ${readSavedPalettes().length + 1}`;
        const entered = prompt("Название для сохранённой палитры:", suggested);
        const name = String(entered || "").trim().slice(0, 28);
        if (!name) return;
        const palettes = readSavedPalettes();
        palettes.unshift({ name, colors: readColors() });
        try {
          localStorage.setItem("rt-user-palettes", JSON.stringify(palettes.slice(0, 8)));
          const oldPanel = menu.root.querySelector('[data-panel="colorTheme"]');
          if (oldPanel) {
            const template = document.createElement("template");
            template.innerHTML = buildColorPanel();
            const newPanel = template.content.firstElementChild;
            if (newPanel) { newPanel.hidden = false; oldPanel.replaceWith(newPanel); }
          }
          rtToast(`Набор «${name}» сохранён`);
        } catch (error) {
          rtToast("Не удалось сохранить набор: " + (error?.message || "ошибка хранилища"));
        }
        return;
      }
      const userPaletteButton = target.closest?.("[data-user-palette]");
      if (userPaletteButton) {
        if (n.classicYouTube?.enabled) { rtToast("Выключи классический режим, чтобы применять темы."); return; }
        const palette = readSavedPalettes()[Number(userPaletteButton.dataset.userPalette)];
        if (!palette) return;
        localStorage.setItem("rt-colors", JSON.stringify(palette.colors));
        window.__rtColors = { ...palette.colors };
        window.dispatchEvent(new Event("l1betube:colors-changed"));
        menu.root.querySelectorAll(".color-input").forEach((input) => { input.value = palette.colors[input.dataset.colorKey] || defaultColors[input.dataset.colorKey]; });
        if (!n.colorTheme.enabled) n.colorTheme.enabled = true;
        p("colorTheme", true);
        saveSettings(); refreshSummary();
        const card = userPaletteButton.closest(".feature-card");
        card?.querySelector("[data-toggle]")?.classList.add("is-on");
        card?.querySelector("[data-toggle]")?.setAttribute("aria-checked", "true");
        const state = card?.querySelector("[data-state]");
        if (state) { state.textContent = "Включено"; state.classList.add("is-on"); }
        rtToast("Применена твоя тема: " + palette.name);
        return;
      }
      const presetButton = target.closest?.("[data-color-preset]");
      if (presetButton) {
        if (n.classicYouTube?.enabled) { rtToast("Выключи классический режим, чтобы применять темы."); return; }
        const preset = colorPresets[presetButton.dataset.colorPreset];
        if (!preset) return;
        localStorage.setItem("rt-colors", JSON.stringify(preset.colors));
        window.__rtColors = { ...preset.colors };
        window.dispatchEvent(new Event("l1betube:colors-changed"));
        menu.root.querySelectorAll(".color-input").forEach((input) => { input.value = preset.colors[input.dataset.colorKey] || defaultColors[input.dataset.colorKey]; });
        if (!n.colorTheme.enabled) n.colorTheme.enabled = true;
        p("colorTheme", true);
        saveSettings();
        refreshSummary();
        const card = presetButton.closest(".feature-card");
        card?.querySelector("[data-toggle]")?.classList.add("is-on");
        card?.querySelector("[data-toggle]")?.setAttribute("aria-checked", "true");
        const state = card?.querySelector("[data-state]");
        if (state) { state.textContent = "Включено"; state.classList.add("is-on"); }
        rtToast("Применена тема: " + preset.title);
        return;
      }
      const resetColors = target.closest?.("[data-color-reset]");
      if (resetColors) {
        if (n.classicYouTube?.enabled) { rtToast("Выключи классический режим, чтобы менять цвета."); return; }
        localStorage.removeItem("rt-colors");
        window.__rtColors = {};
        menu.root.querySelectorAll(".color-input").forEach((input) => { input.value = defaultColors[input.dataset.colorKey]; });
        if (!n.colorTheme.enabled) n.colorTheme.enabled = true;
        p("colorTheme", true);
        saveSettings();
        refreshSummary();
        const card = resetColors.closest(".feature-card");
        card?.querySelector("[data-toggle]")?.classList.add("is-on");
        card?.querySelector("[data-toggle]")?.setAttribute("aria-checked", "true");
        const state = card?.querySelector("[data-state]");
        if (state) { state.textContent = "Включено"; state.classList.add("is-on"); }
        rtToast("Цвета возвращены к стандартным");
      }
    });
    menu.root.addEventListener("input", (event) => {
      const target = event.target;
      if (target?.id === "rt-search") applySearch();
      const subtitleInput = target.closest?.("[data-subtitle-setting]");
      if (subtitleInput) {
        const value = Math.min(200, Math.max(subtitleInput.dataset.subtitleSetting === "size" ? 100 : 0, Number(subtitleInput.value) || 0));
        const output = menu.root.querySelector(`[data-subtitle-output="${CSS.escape(subtitleInput.dataset.subtitleSetting)}"]`);
        if (output) output.textContent = `${value}%`;
      }
      const layoutInput = target.closest?.("[data-layout-setting]");
      if (layoutInput) {
        const key = layoutInput.dataset.layoutSetting;
        const output = menu.root.querySelector(`[data-layout-output="${CSS.escape(key)}"]`);
        const suffix = layoutRanges[key]?.[3] || "";
        if (output) output.textContent = `${layoutInput.value} ${suffix}`;
      }
      const input = target.closest?.(".color-input");
      if (!input) return;
      if (n.classicYouTube?.enabled) { rtToast("Выключи классический режим, чтобы менять цвета."); return; }
      const colors = readColors();
      colors[input.dataset.colorKey] = input.value;
      localStorage.setItem("rt-colors", JSON.stringify(colors));
      window.__rtColors = colors;
      window.dispatchEvent(new Event("l1betube:colors-changed"));
      if (!n.colorTheme.enabled) setFeature("colorTheme", true);
      else { p("colorTheme", true); saveSettings(); }
    });
    menu.root.addEventListener("change", async (event) => {
      const breakInput = event.target.closest?.("[data-break-reminder-minutes]");
      if (breakInput) {
        const value = Number(breakInput.value);
        const minutes = [15, 30, 45, 60, 90, 120, 180].includes(value) ? value : 60;
        localStorage.setItem("rt-break-reminder-minutes", String(minutes));
        if (!n.breakReminder.enabled) setFeature("breakReminder", true);
        else p("breakReminder", true);
        rtToast(`Напоминание установлено: каждые ${minutes} мин`);
        return;
      }
      const recommendationInput = event.target.closest?.("[data-recommendation-limit]");
      if (recommendationInput) {
        const key = recommendationInput.dataset.recommendationLimit;
        if (key !== "min" && key !== "max") return;
        const value = Math.min(1440, Math.max(0, Math.floor(Number(recommendationInput.value) || 0)));
        const limits = { min: 0, max: 0 };
        try {
          const saved = JSON.parse(localStorage.getItem("rt-recommendation-limits") || "{}");
          limits.min = Math.min(1440, Math.max(0, Math.floor(Number(saved?.min) || 0)));
          limits.max = Math.min(1440, Math.max(0, Math.floor(Number(saved?.max) || 0)));
        } catch {}
        limits[key] = value;
        if (limits.min > 0 && limits.max > 0 && limits.min > limits.max) {
          limits[key === "min" ? "max" : "min"] = value;
          const other = menu.root.querySelector(`[data-recommendation-limit="${key === "min" ? "max" : "min"}"]`);
          if (other) other.value = String(value);
        }
        localStorage.setItem("rt-recommendation-limits", JSON.stringify(limits));
        recommendationInput.value = String(value);
        if (!n.filterRecommendations.enabled) setFeature("filterRecommendations", true);
        else p("filterRecommendations", true);
        rtToast("Фильтр длительности сохранён");
        return;
      }
      const subtitleInput = event.target.closest?.("[data-subtitle-setting]");
      if (subtitleInput) {
        const key = subtitleInput.dataset.subtitleSetting;
        if (key !== "size" && key !== "opacity") return;
        const range = key === "size" ? [100, 200] : [0, 100];
        const value = Math.min(range[1], Math.max(range[0], Math.floor(Number(subtitleInput.value) || 0)));
        let settings = { size: 125, opacity: 70 };
        try { settings = { ...settings, ...JSON.parse(localStorage.getItem("rt-subtitle-style") || "{}") }; } catch {}
        settings[key] = value;
        localStorage.setItem("rt-subtitle-style", JSON.stringify(settings));
        subtitleInput.value = String(value);
        const output = menu.root.querySelector(`[data-subtitle-output="${CSS.escape(key)}"]`);
        if (output) output.textContent = `${value}%`;
        if (!n.subtitleStyle.enabled) setFeature("subtitleStyle", true);
        else p("subtitleStyle", true);
        return;
      }
      const layoutInput = event.target.closest?.("[data-layout-setting]");
      if (layoutInput) {
        if (n.classicYouTube?.enabled) { rtToast("Классический режим отключает дополнительное оформление."); return; }
        const key = layoutInput.dataset.layoutSetting;
        if (!Object.prototype.hasOwnProperty.call(layoutDefaults, key)) return;
        const range = layoutRanges[key];
        const value = Math.min(range[1], Math.max(range[0], Number(layoutInput.value) || layoutDefaults[key]));
        const values = readLayoutSettings(); values[key] = value;
        localStorage.setItem("rt-layout-settings", JSON.stringify(values));
        const output = menu.root.querySelector(`[data-layout-output="${CSS.escape(key)}"]`);
        if (output) output.textContent = `${value} ${range[3]}`;
        if (!n.studioLayout.enabled) setFeature("studioLayout", true);
        else { p("studioLayout", true); saveSettings(); }
        rtToast("Настройки сетки применены");
        return;
      }
      const fileInput = event.target.closest?.("[data-import-palette]");
      const file = fileInput?.files?.[0];
      if (!file) return;
      if (n.classicYouTube?.enabled) { rtToast("Выключи классический режим, чтобы применять темы."); fileInput.value = ""; return; }
      try {
        if (file.size > 64 * 1024) throw new Error("Файл слишком большой");
        const parsed = JSON.parse(await file.text());
        const candidate = parsed?.colors && typeof parsed.colors === "object" ? parsed.colors : parsed;
        const imported = { ...defaultColors };
        for (const key of Object.keys(defaultColors)) {
          const value = candidate?.[key];
          if (typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)) imported[key] = value;
        }
        localStorage.setItem("rt-colors", JSON.stringify(imported));
        window.__rtColors = imported;
        if (!n.colorTheme.enabled) setFeature("colorTheme", true);
        else { p("colorTheme", true); saveSettings(); }
        menu.root.querySelectorAll(".color-input").forEach((input) => { input.value = imported[input.dataset.colorKey] || defaultColors[input.dataset.colorKey]; });
        rtToast("Палитра импортирована");
      } catch (error) {
        rtToast("Не удалось импортировать тему: " + (error?.message || "неверный файл"));
      } finally { fileInput.value = ""; }
    });
    menu.root.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        menu.root.querySelector("#rt-search")?.focus();
        return;
      }
      if (event.key === "Tab" && menu && !menu.host.hidden) {
        const dialog = menu.root.querySelector('[role="dialog"]');
        const focusable = [...(dialog?.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])') || [])].filter((el) => !el.hidden && el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && menu.root.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && menu.root.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
  }
  menu.host.hidden = false;
  previousDocumentOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";
  refreshSummary();
  setTimeout(() => menu.root.querySelector("#rt-search")?.focus(), 0);
};
const closeMenu = () => {
  if (!menu) return;
  menu.host.hidden = true;
  document.documentElement.style.overflow = previousDocumentOverflow;
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
};
const toggleMenu = () => {
  if (menu && !menu.host.hidden) closeMenu();
  else {
    lastFocusedElement = document.activeElement;
    openMenu();
  }
};
d(`
#watch-flexy #actions:has(> :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn)),
ytd-watch-metadata #actions:has(> :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn)),
#top-level-buttons-computed:has(> .rt-copy-video-id) {
  display:flex !important;
  flex-wrap:wrap !important;
  align-items:center !important;
  gap:6px !important;
  min-width:0 !important;
  max-width:100% !important;
  box-sizing:border-box !important;
}
@media (min-width:1600px) {
  #watch-flexy #top-row:has(#actions > :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn)),
  ytd-watch-metadata #top-row:has(#actions > :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn)) {
    align-items:center !important;
  }
  #watch-flexy #actions:has(> :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn)),
  ytd-watch-metadata #actions:has(> :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn)) {
    flex-direction:row !important;
    flex-wrap:nowrap !important;
    align-self:center !important;
    margin-top:0 !important;
  }
  #watch-flexy #actions:has(> :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn)) > *,
  ytd-watch-metadata #actions:has(> :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn)) > * {
    flex:0 1 auto !important;
    width:auto !important;
    min-width:0 !important;
    max-width:100% !important;
    margin:0 !important;
  }
}
#watch-flexy #actions > :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn),
ytd-watch-metadata #actions > :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn),
#top-level-buttons-computed > .rt-copy-video-id {
  box-sizing:border-box !important;
  flex:0 1 auto !important;
  min-width:0 !important;
  max-width:100% !important;
  height:auto !important;
  min-height:34px !important;
  margin:0 !important;
  padding:4px 8px !important;
  white-space:normal !important;
  overflow-wrap:anywhere !important;
  font-size:12px !important;
  line-height:1.15 !important;
  text-align:center !important;
}
#watch-flexy #actions > :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn),
ytd-watch-metadata #actions > :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn) {
  background:var(--rt-chip,var(--yt-spec-button-chip-background,#272727)) !important;
  color:var(--rt-text,var(--yt-spec-text-primary,#f1f1f1)) !important;
  border:1px solid var(--rt-border,var(--yt-spec-outline,#4a4a4a)) !important;
  transition:background-color .18s ease,color .18s ease,border-color .18s ease !important;
}
#watch-flexy #actions > :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn):hover,
ytd-watch-metadata #actions > :is(.rt-copy-time-btn,.rt-pip-btn,.rt-loop-btn,.rt-cinema-btn,.rt-copy-title-btn,.rt-speed-btn):hover {
  background:var(--rt-accent,var(--yt-spec-call-to-action,#3ea6ff)) !important;
  color:var(--rt-accent-text,#fff) !important;
  border-color:var(--rt-accent,var(--yt-spec-call-to-action,#3ea6ff)) !important;
}
#watch-flexy #actions > :is(.rt-loop-btn[aria-pressed="true"],.rt-cinema-btn[aria-pressed="true"]),
ytd-watch-metadata #actions > :is(.rt-loop-btn[aria-pressed="true"],.rt-cinema-btn[aria-pressed="true"]) {
  background:var(--rt-accent,var(--yt-spec-call-to-action,#3ea6ff)) !important;
  color:var(--rt-accent-text,#fff) !important;
  border-color:var(--rt-accent,var(--yt-spec-call-to-action,#3ea6ff)) !important;
}`, "rt-watch-action-layout");
let spacePress = null;
const isSpaceKey = (event) =>
  event.code === "Space" || event.key === " " || event.key === "Spacebar";
window.addEventListener("keydown", (event) => {
  if (!isSpaceKey(event)) return;
  const target = event.target;
  if (
    target?.closest?.("#rt-settings-host") ||
    target?.isContentEditable ||
    /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName || "") ||
    !rtVideo()
  )
    return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (event.repeat || spacePress) return;
  const video = rtVideo();
  if (!video) return;
  const press = {
    video,
    playbackRate: video.playbackRate,
    accelerated: false,
    timer: null,
  };
  spacePress = press;
  press.timer = setTimeout(() => {
    if (spacePress !== press) return;
    press.accelerated = true;
    if (!video.isConnected) return;
    video.playbackRate = 2;
    if (video.paused) video.play().catch(() => {});
  }, 180);
}, true);
window.addEventListener("keyup", (event) => {
  if (!isSpaceKey(event) || !spacePress) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const press = spacePress;
  spacePress = null;
  clearTimeout(press.timer);
  if (!press.video.isConnected) return;
  if (press.accelerated) press.video.playbackRate = press.playbackRate;
  else if (press.video.paused) press.video.play().catch(() => {});
  else press.video.pause();
}, true);
window.addEventListener("blur", () => {
  if (!spacePress) return;
  const press = spacePress;
  spacePress = null;
  clearTimeout(press.timer);
  if (press.accelerated && press.video.isConnected) {
    press.video.playbackRate = press.playbackRate;
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "F2") {
    event.preventDefault();
    event.stopPropagation();
    toggleMenu();
  } else if (event.key === "Escape" && menu && !menu.host.hidden) {
    event.preventDefault();
    event.stopPropagation();
    closeMenu();
  }
}, true);
if (settingsNeedMigration) saveSettings();
if (!storedSettings) setTimeout(openMenu, 3000);
function d(e,t){if(document.getElementById(t))return;let r=document.createElement("style");r.textContent=e,r.id=t,(document.head??document.documentElement).append(r)}})();
