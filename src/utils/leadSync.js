import { PROJECT_CONFIG } from '../data/projectData';

const LOCAL_STORAGE_KEY = 'vyomora_demo_enquiries';

/**
 * Saves the qualified lead locally for demo inspection and, when configured,
 * posts it to a Google Apps Script Web App URL to append a row in Google Sheets.
 */
export async function syncQualifiedLead(entry) {
  // 1. Always save locally for demo resilience
  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    existing.push(entry);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota or private browsing errors
  }

  // 2. Post to Google Sheets Apps Script Web App if configured
  const webhookUrl = PROJECT_CONFIG.googleSheetWebhookUrl?.trim();
  if (!webhookUrl) return { syncedToSheet: false };

  try {
    // Use no-cors + text/plain so Google Apps Script Web App accepts cross-origin POSTs cleanly
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(entry),
    });
    return { syncedToSheet: true };
  } catch {
    return { syncedToSheet: false };
  }
}
