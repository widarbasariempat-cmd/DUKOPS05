(function () {
  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  function sanitizeFileNamePart(value, fallback) {
    const sanitized = String(value == null ? "" : value)
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-")
      .replace(/\s+/g, " ")
      .replace(/[. ]+$/g, "")
      .trim();
    return sanitized || fallback;
  }

  function buildPdfFileName(villageCode, villageName, monthIndex, year) {
    const code = sanitizeFileNamePart(villageCode, "B");
    const village = sanitizeFileNamePart(villageName, "desa");
    const month = monthNames[Number(monthIndex)] || monthNames[0];
    const parsedYear = Number(year);
    const finalYear = Number.isInteger(parsedYear) && parsedYear > 0
      ? parsedYear
      : new Date().getFullYear();

    return `${code}-${village}_${month}_${finalYear}`;
  }

  window.PdfFileName = Object.freeze({
    build: buildPdfFileName,
    sanitizePart: sanitizeFileNamePart
  });
})();
