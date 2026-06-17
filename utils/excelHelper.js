function excelDateToJSDate(serial) {
  if (!serial) return null;
  const utc_days = Math.floor(serial - 25569);
  const utc_value = utc_days * 86400; // seconds
  const date_info = new Date(utc_value * 1000);

  // Add fractional day (time)
  const fractional_day = serial - Math.floor(serial);
  const total_seconds = Math.floor(86400 * fractional_day);
  date_info.setSeconds(total_seconds);

  return date_info;
}

function formatDateForMySQL(date) {
  if (!date) return null;
  return date.toISOString().slice(0, 19).replace('T', ' ');
}

module.exports = { excelDateToJSDate, formatDateForMySQL };
