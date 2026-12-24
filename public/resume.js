// Start the file request from the secure page, after any HTTP upgrade has finished.
if (location.protocol === 'http:' && !window.isSecureContext) {
  const securePage = new URL(location.href);
  securePage.protocol = 'https:';
  location.replace(securePage.href);
} else if (window.isSecureContext) {
  document.querySelector('a[download]').click();
}
