// Gmail Quick Filter - Background Script

chrome.commands.onCommand.addListener((command) => {
  if (command === 'create-filter') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.url?.includes('mail.google.com')) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'createFilter' });
      }
    });
  }
});
