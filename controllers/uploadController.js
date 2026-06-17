const db = require("../config/db");
const xlsx = require("xlsx");
const { excelDateToJSDate, formatDateForMySQL } = require("../utils/excelHelper");

exports.getUpload = (req, res) => {
  res.render("upload", { username: req.session.user.username });
};

exports.postUpload = (req, res) => {
  if (!req.file) {
    return res.redirect("/upload?error=No file uploaded");
  }

  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    const rows = xlsx.utils.sheet_to_json(sheet, { defval: null });

    console.log("First parsed row:", rows[0]);

    rows.forEach(row => {
      const sql = `
        INSERT INTO transactions (
          transaction_id, plaza_id, lane_id, lane_direction,
          identification_mechanism, transaction_datetime, tag_id, read_datetime,
          journey_type, journey_amount, transaction_amount, enotice_amount,
          settlement_amount, price_mode, netc_txn_type, plaza_vc, avc, mvc,
          vehicle_reg_no, exception_code, acquirer_id, issuer_id, response_code,
          transaction_status, response_amount, txn_classification, acquirer_bank_sent_time
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      `;

      const values = [
        row["Transaction ID"], row["Plaza ID"], row["Lane Id"], row["Lane Direction"],
        row["Identification Mechanism"],
        formatDateForMySQL(excelDateToJSDate(row["Transaction Date Time"])),
        row["Tag Id"],
        formatDateForMySQL(excelDateToJSDate(row["Read Date Time"])),
        row["Journey Type"], row["Journey Amount"], row["Transaction Amount"], row["eNotice Amount (2X)"],
        row["Settlement Amount"], row["Price Mode"], row["NETC Txn Type"], row["Plaza VC"], row["AVC"], row["MVC"],
        row["Vehicle Reg No"], row["Exception Code"], row["Acquirer Id"], row["Issuer Id"], row["Response Code"],
        row["Transaction Status"], row["Response Amount"], row["Txn Classification"],
        formatDateForMySQL(excelDateToJSDate(row["Acquirer Bank Sent Time"]))
      ];

      db.query(sql, values, (err) => {
        if (err) console.error("Insert error:", err);
      });
    });

    res.redirect("/transactions?success=1");
  } catch (error) {
    console.error("Upload error:", error);
    res.redirect("/upload?error=File upload failed");
  }
};