// Hàm này sẽ được tiêm trực tiếp vào trang web đang mở để tìm iframe
function scanYouTubeIframes() {
  const iframes = document.querySelectorAll('iframe');
  const results = [];
  const seenIds = new Set();

  // Regex bắt ID video từ youtube.com/embed/ hoặc youtube-nocookie.com/embed/
  const ytRegex = /(?:youtube\.com|youtube-nocookie\.com)\/embed\/([a-zA-Z0-9_-]{11})/;

  iframes.forEach((iframe) => {
    // Kiểm tra cả src và data-src (dành cho các web dùng lazy-load)
    const rawSrc = iframe.getAttribute('src') || iframe.getAttribute('data-src') || '';
    const match = rawSrc.match(ytRegex);

    if (match && match[1]) {
      const videoId = match[1];
      let startTime = 0;

      // Trích xuất tham số start hoặc t nếu có
      try {
        const fullUrl = rawSrc.startsWith('//') ? 'https:' + rawSrc : rawSrc;
        const urlObj = new URL(fullUrl);
        const startParam = urlObj.searchParams.get('start') || urlObj.searchParams.get('t');
        if (startParam) {
          startTime = parseInt(startParam.replace(/\D/g, ''), 10) || 0;
        }
      } catch (e) {}

      const uniqueKey = `${videoId}_${startTime}`;
      if (!seenIds.has(uniqueKey)) {
        seenIds.add(uniqueKey);
        results.push({
          videoId,
          startTime,
          title: iframe.getAttribute('title') || `Video ID: ${videoId}`
        });
      }
    }
  });

  return results;
}

// Hàm hiển thị kết quả lên giao diện Popup
function renderResults(videos) {
  const statusBar = document.getElementById('status-bar');
  const listEl = document.getElementById('video-list');
  listEl.innerHTML = '';

  if (!videos || videos.length === 0) {
    statusBar.textContent = 'Hoàn tất quét trang.';
    listEl.innerHTML = `<div class="empty-state">Không tìm thấy video YouTube nhúng nào trên trang này.<br><small>(Nếu video chưa tải xong, hãy cuộn trang rồi bấm "Quét lại")</small></div>`;
    return;
  }

  statusBar.textContent = `Tìm thấy ${videos.length} video YouTube nhúng:`;

  videos.forEach((video) => {
    const watchUrl = video.startTime > 0
      ? `https://www.youtube.com/watch?v=${video.videoId}&t=${video.startTime}s`
      : `https://www.youtube.com/watch?v=${video.videoId}`;

    const card = document.createElement('div');
    card.className = 'video-card';
    card.innerHTML = `
      <img class="thumb" src="https://i.ytimg.com/vi/${video.videoId}/mqdefault.jpg" alt="Thumbnail">
      <div class="info">
        <div class="video-id" title="${video.title}">${video.title}</div>
        <div class="meta">ID: ${video.videoId} ${video.startTime > 0 ? `• Bắt đầu: ${video.startTime}s` : ''}</div>
        <div class="actions">
          <button class="btn btn-copy" data-url="${watchUrl}">Copy Link</button>
          <a class="btn btn-open" href="${watchUrl}" target="_blank">Mở YouTube ↗</a>
        </div>
      </div>
    `;
    listEl.appendChild(card);
  });

  // Gắn sự kiện Copy
  document.querySelectorAll('.btn-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-url');
      navigator.clipboard.writeText(url).then(() => {
        const originalText = btn.textContent;
        btn.textContent = '✓ Đã chép';
        btn.style.background = '#16a34a';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
        }, 1500);
      });
    });
  });
}

// Thực thi quét trên Tab đang mở
async function runScan() {
  const statusBar = document.getElementById('status-bar');
  statusBar.textContent = 'Đang quét trang web...';

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Không thể chạy script trên các trang hệ thống như chrome://
    if (!tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('edge://')) {
      statusBar.textContent = 'Không hỗ trợ trang hệ thống trình duyệt.';
      return;
    }

    const injectionResults = await chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true }, // allFrames: true giúp quét xuyên cả iframe lồng nhau
      func: scanYouTubeIframes
    });

    // Gom kết quả từ tất cả các frame
    const allVideos = [];
    const globalSeen = new Set();

    injectionResults.forEach((frameResult) => {
      if (frameResult.result) {
        frameResult.result.forEach((v) => {
          const key = `${v.videoId}_${v.startTime}`;
          if (!globalSeen.has(key)) {
            globalSeen.add(key);
            allVideos.push(v);
          }
        });
      }
    });

    renderResults(allVideos);
  } catch (err) {
    statusBar.textContent = 'Lỗi khi quét trang này.';
    console.error(err);
  }
}

document.addEventListener('DOMContentLoaded', runScan);
document.getElementById('rescan-btn').addEventListener('click', runScan);