const db = require("../config/db");

exports.getDashboard = (req, res) => {
  db.query(
    "SELECT COUNT(*) AS totalRecords, SUM(transaction_amount) AS totalTxnAmount, SUM(enotice_amount) AS totalEnoticeAmount FROM transactions",
    (err, txnSummary) => {
      if (err) throw err;

      const totalRecords = txnSummary[0].totalRecords || 0;
      const totalTxnAmount = txnSummary[0].totalTxnAmount || 0;
      const totalEnoticeAmount = txnSummary[0].totalEnoticeAmount || 0;

      res.render("dashboard", {
        username: req.session.user.username,
        totalRecords,
        totalTxnAmount,
        totalEnoticeAmount
      });
    }
  );
};
