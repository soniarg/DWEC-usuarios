const sql = require("../config/db.js");

const Task = function(task) {
  this.titol = task.titol;
  this.descripcio = task.descripcio;
  this.data_limit = task.data_limit;
  this.estat = task.estat;
};

Task.getAll = result => {
  sql.query("SELECT * FROM tasques ORDER BY data_creacio DESC", (err, res) => {
    if (err) return result(null, err);
    result(null, res);
  });
};

Task.create = (newTask, result) => {
  sql.query("INSERT INTO tasques SET ?", newTask, (err, res) => {
    if (err) return result(err, null);
    result(null, { id: res.insertId, ...newTask });
  });
};

Task.updateById = (id, task, result) => {
  sql.query(
    "UPDATE tasques SET titol = ?, descripcio = ?, data_limit = ?, estat = ? WHERE id = ?",
    [task.titol, task.descripcio, task.data_limit, task.estat, id],
    (err, res) => {
      if (err) return result(null, err);
      result(null, res);
    }
  );
};

Task.remove = (id, result) => {
  sql.query("DELETE FROM tasques WHERE id = ?", id, (err, res) => {
    if (err) return result(null, err);
    result(null, res);
  });
};

// Añadimos findById para cumplir requisitos
Task.findById = (id, result) => {
  sql.query("SELECT * FROM tasques WHERE id = ?", [id], (err, res) => {
    if (err) return result(err, null);
    if (res.length) return result(null, res[0]);
    result({ kind: "not_found" }, null);
  });
};

module.exports = Task;