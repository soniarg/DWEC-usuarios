const Task = require("../models/task.model.js");

exports.findAll = (req, res) => {
  Task.getAll((err, data) => {
    if (err) res.status(500).send({ message: err.message });
    else res.send(data);
  });
};

exports.create = (req, res) => {
  if (!req.body) return res.status(400).send({ message: "Contenido vacío" });
  
  const task = new Task({
    titol: req.body.titol,
    descripcio: req.body.descripcio,
    data_limit: req.body.data_limit,
    estat: req.body.estat || 'pendent'
  });

  Task.create(task, (err, data) => {
    if (err) res.status(500).send({ message: err.message });
    else res.send(data);
  });
};

exports.findOne = (req, res) => {
    Task.findById(req.params.id, (err, data) => {
        if (err) res.status(500).send({ message: "Error al buscar" });
        else res.send(data);
    });
};

exports.update = (req, res) => {
    Task.updateById(req.params.id, new Task(req.body), (err, data) => {
        if (err) res.status(500).send({ message: "Error al actualizar" });
        else res.send(data);
    });
};

exports.delete = (req, res) => {
    Task.remove(req.params.id, (err, data) => {
        if (err) res.status(500).send({ message: "Error al borrar" });
        else res.send({ message: "Borrado!" });
    });
};