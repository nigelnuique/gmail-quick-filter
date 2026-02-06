// Gmail Quick Filter - Content Script v4
// Tested with actual Gmail DOM inspection

(function() {
  'use strict';

  // Extract sender email from open email view
  function getSenderEmail() {
    // Look for headings that contain email patterns (like "Google Cloud CloudPlatform-noreply@google.com")
    const headings = document.querySelectorAll('h3, [role="heading"]');
    for (const h of headings) {
      const text = h.textContent || '';
      const match = text.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi);
      if (match) {
        return match[0];
      }
    }

    // Look for [email] attribute
    const withEmail = document.querySelectorAll('[email]');
    for (const el of withEmail) {
      const email = el.getAttribute('email');
      if (email && email.includes('@')) {
        return email;
      }
    }

    // Parse from gridcell or cell elements that might contain sender info
    const cells = document.querySelectorAll('[role="gridcell"], [role="cell"]');
    for (const cell of cells) {
      const text = cell.textContent || '';
      const match = text.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi);
      if (match) {
        // Skip common non-sender emails
        for (const m of match) {
          const lower = m.toLowerCase();
          if (!lower.includes('gmail.com') && !lower.includes('google.com/mail')) {
            return m;
          }
        }
        return match[0];
      }
    }

    return null;
  }

  // Show toast notification
  function showToast(message, type = 'info') {
    const existing = document.getElementById('gqf-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'gqf-toast';
    toast.className = `gqf-toast gqf-toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('gqf-show'), 10);
    setTimeout(() => {
      toast.classList.remove('gqf-show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Open filter dialog and fill From field
  function createFilter() {
    const email = getSenderEmail();
    
    if (!email) {
      showToast('Open an email first!', 'error');
      return;
    }

    // Copy to clipboard as backup
    navigator.clipboard.writeText(email).catch(() => {});
    showToast(`Creating filter for: ${email}`);

    // Find and click Advanced search options button
    const searchBtn = document.querySelector(
      'button[aria-label="Advanced search options"], ' +
      'button[aria-label="Show search options"]'
    );

    if (searchBtn) {
      searchBtn.click();
      
      // Wait for dialog to open, retry until From field appears
      let attempts = 0;
      const tryFill = () => {
        attempts++;
        // Gmail's From field has class "aQa"
        const fromInput = document.querySelector('input.aQa');
        if (fromInput) {
          fromInput.focus();
          fromInput.value = email;
          fromInput.dispatchEvent(new Event('input', { bubbles: true }));
          fromInput.dispatchEvent(new Event('change', { bubbles: true }));
          showToast(`From: ${email} — Click "Create filter"`, 'success');
        } else if (attempts < 20) {
          setTimeout(tryFill, 150);
        } else {
          showToast(`Copied: ${email} — Paste in From field`, 'info');
        }
      };
      setTimeout(tryFill, 500);
    } else {
      // Dialog might already be open, try filling directly
      fillFromField(email);
    }
  }

  function fillFromField(email) {
    // Gmail's From field has class "aQa"
    const fromInput = document.querySelector('input.aQa');
    if (fromInput) {
      fromInput.focus();
      fromInput.value = email;
      fromInput.dispatchEvent(new Event('input', { bubbles: true }));
      fromInput.dispatchEvent(new Event('change', { bubbles: true }));
      showToast(`From: ${email} — Click "Create filter"`, 'success');
      return;
    }
    showToast(`Copied: ${email} — Paste in From field`, 'info');
  }

  // Add floating button
  function addButton() {
    if (document.getElementById('gqf-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'gqf-btn';
    btn.innerHTML = '📧';
    btn.title = 'Create filter from sender (Ctrl+Shift+F)';
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      createFilter();
    });
    document.body.appendChild(btn);
  }

  // Handle keyboard shortcut
  chrome.runtime?.onMessage?.addListener((msg, sender, respond) => {
    if (msg.action === 'createFilter') {
      createFilter();
      respond({ ok: true });
    }
    return true;
  });

  // Initialize
  function init() {
    const interval = setInterval(() => {
      if (document.querySelector('[role="navigation"], .nH, .aeH')) {
        clearInterval(interval);
        addButton();
      }
    }, 500);
    setTimeout(() => clearInterval(interval), 15000);
  }

  init();
})();
