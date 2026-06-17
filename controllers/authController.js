const db = require("../config/db");

exports.getLogin = (req, res) => {
  const error = req.query.error || "";
  res.render("login", { error });
};

exports.postLogin = (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.redirect("/login?error=Username and password are required");
  }

  const sql = "SELECT * FROM users WHERE username = ?";
  db.query(sql, [username], (err, results) => {
    if (err) throw err;
    
    if (results.length === 0) {
      return res.redirect("/login?error=Please Check Username");
    }
    
    const user = results[0];
    if (user.password !== password) {
      return res.redirect("/login?error=Wrong Password");
    }
    
    req.session.user = user;
    res.redirect("/dashboard");
  });
};

exports.getLogout = (req, res) => {
  req.session.destroy();
  res.redirect("/login");
};
