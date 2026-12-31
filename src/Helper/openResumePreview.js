export function openResumePreview(event) {
  // The anchor's download attribute handles saving the same PDF.
  window.open(event.currentTarget.href, "_blank", "noopener,noreferrer");
}
