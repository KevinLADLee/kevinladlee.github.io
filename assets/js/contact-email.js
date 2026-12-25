(() => {
  const toggle = document.getElementById("email-toggle");
  const details = document.getElementById("email-details");
  const link = document.getElementById("email-address");
  const copy = document.getElementById("email-copy");

  function close() {
    details.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    link.removeAttribute("href");
    link.textContent = "";
    copy.textContent = "Copy";
  }

  toggle.addEventListener("click", (event) => {
    if (!details.hidden) return close();
    if (!event.isTrusted) return;

    // Simple obfuscation for static scrapers. Only assemble the address on activation.
    const mailbox = String.fromCharCode(99, 104, 101, 110, 103, 121, 97, 110, 103, 108, 105);
    const domain = String.fromCharCode(99, 111, 110, 110, 101, 99, 116, 46, 104, 107, 117, 46, 104, 107);
    link.textContent = [mailbox, domain].join("@");
    link.href = "mailto:" + link.textContent;
    details.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
  });

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(link.textContent);
      if (!details.hidden) copy.textContent = "Copied";
    } catch {
      if (details.hidden) return;
      window.getSelection()?.selectAllChildren(link);
      copy.textContent = "Copy manually";
    }
  });

  document.addEventListener("click", (event) => {
    if (!details.hidden && !toggle.contains(event.target) && !details.contains(event.target)) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || details.hidden) return;
    close();
    toggle.focus();
  });
  window.addEventListener("pagehide", close);
  toggle.hidden = false;
})();
