chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "downloadVideo" && request.url) {
        chrome.downloads.download({
            url: request.url,
            saveAs: true
        });
    }
});