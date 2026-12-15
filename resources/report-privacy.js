// Only prototype records carry demo values. Reset every column when the table is redrawn.
function refreshReportPrivacy(dialog) {
  const table = dialog.querySelector("table");
  table.querySelectorAll("th[data-private]").forEach(header => {
    const field = header.dataset.private;
    const label = header.dataset.label || header.textContent.trim();
    header.dataset.label = label;
    const cells = [...table.querySelectorAll('tbody td[data-private="' + field + '"]')];

    function setVisibility(button, visible) {
      const bulk = button.closest("th") !== null;
      const action = visible ? "隐藏" : "查看";
      button.title = (bulk ? "批量" : "") + action + label;
      button.setAttribute("aria-label", button.title);
      button.setAttribute("aria-pressed", String(visible));
      if (!bulk) {
        const cell = button.closest("td");
        button.previousElementSibling.textContent = visible ? cell.dataset.demoValue : cell.dataset.masked;
      }
    }

    function addControl(cell, text) {
      const wrapper = document.createElement("span");
      wrapper.className = "report-private-value";
      const value = document.createElement("span");
      value.textContent = text;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "report-eye";
      button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 12c2.3-4 5.6-6 10-6s7.7 2 10 6c-2.3 4-5.6 6-10 6s-7.7-2-10-6Z"/>
        <circle cx="12" cy="12" r="3"/>
        <path class="eye-slash" d="M3 21 21 3"/>
      </svg>`;
      wrapper.append(value, button);
      cell.replaceChildren(wrapper);
      setVisibility(button, false);
      return button;
    }

    const bulkButton = addControl(header, label);
    bulkButton.disabled = cells.length === 0;
    const buttons = cells.map(cell => {
      cell.dataset.masked = cell.dataset.masked || cell.textContent;
      const button = addControl(cell, cell.dataset.masked);
      button.addEventListener("click", () => {
        setVisibility(button, button.getAttribute("aria-pressed") !== "true");
        const allVisible = buttons.every(item => item.getAttribute("aria-pressed") === "true");
        setVisibility(bulkButton, allVisible);
      });
      return button;
    });
    bulkButton.addEventListener("click", () => {
      const show = bulkButton.getAttribute("aria-pressed") !== "true";
      buttons.forEach(button => setVisibility(button, show));
      setVisibility(bulkButton, show);
    });
  });
}
