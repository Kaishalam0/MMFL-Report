const db = require("../config/db");

exports.getTransactions = (req, res) => {
  const success = req.query.success || "";
  const status = req.query.status || "";
  const journeyType = req.query.journey_type || "";
  const txnClass = req.query.txn_classification || "";
  const netcType = req.query.netc_txn_type || "";
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  let txnSql = "SELECT * FROM transactions WHERE 1=1";
  let txnParams = [];

  if (status) { txnSql += " AND transaction_status = ?"; txnParams.push(status); }
  if (journeyType) { txnSql += " AND journey_type = ?"; txnParams.push(journeyType); }
  if (txnClass) { txnSql += " AND txn_classification = ?"; txnParams.push(txnClass); }
  if (netcType) { txnSql += " AND netc_txn_type = ?"; txnParams.push(netcType); }

  txnSql += " LIMIT ? OFFSET ?";
  txnParams.push(limit, offset);

  db.query(txnSql, txnParams, (err, txnResults) => {
    if (err) throw err;

    let countSql = "SELECT COUNT(*) as total FROM transactions WHERE 1=1";
    let countParams = [];
    if (status) { countSql += " AND transaction_status = ?"; countParams.push(status); }
    if (journeyType) { countSql += " AND journey_type = ?"; countParams.push(journeyType); }
    if (txnClass) { countSql += " AND txn_classification = ?"; countParams.push(txnClass); }
    if (netcType) { countSql += " AND netc_txn_type = ?"; countParams.push(netcType); }

    db.query(countSql, countParams, (err2, countResult) => {
      if (err2) throw err2;
      const total = countResult[0].total;
      const totalPages = Math.ceil(total / limit);

      res.render("transactions", {
        username: req.session.user.username,
        transactions: txnResults,
        success,
        status,
        journeyType,
        txnClass,
        netcType,
        page,
        totalPages,
        pages: Array.from({ length: Math.min(7, totalPages) }, (_, i) => 
          Math.max(1, Math.min(page - 3 + i, totalPages))
        ).filter((v, i, a) => a.indexOf(v) === i)
      });
    });
  });
};