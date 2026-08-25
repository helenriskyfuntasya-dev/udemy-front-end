function getVideoUrl() {
    const video = document.querySelector("video");

    if (!video) {
        return null;
    }

    return video.currentSrc || video.src;
}

function createDownloadButton() {
    if (document.getElementById("simple-video-download-btn")) {
        return;
    }

    const button = document.createElement("button");

    button.id = "simple-video-download-btn";
    button.textContent = "Download Video";

    button.style.position = "fixed";
    button.style.top = "20px";
    button.style.right = "20px";
    button.style.zIndex = "999999";
    button.style.padding = "10px 18px";
    button.style.backgroundColor = "#4CAF50";
    button.style.color = "#fff";
    button.style.border = "none";
    button.style.borderRadius = "6px";
    button.style.cursor = "pointer";
    button.style.fontSize = "14px";
    button.style.fontWeight = "bold";

    button.addEventListener("click", function () {
        const videoUrl = getVideoUrl();

        if (!videoUrl) {
            alert("Tidak menemukan video yang bisa diunduh.");
            return;
        }

        chrome.runtime.sendMessage({
            action: "downloadVideo",
            url: videoUrl
        });
    });

    document.body.appendChild(button);
}

function checkVideo() {
    if (document.querySelector("video")) {
        createDownloadButton();
    }
}

const observer = new MutationObserver(checkVideo);

observer.observe(document.body, {
    childList: true,
    subtree: true
});

checkVideo();

console.log("Simple Video Downloader extension is running!");