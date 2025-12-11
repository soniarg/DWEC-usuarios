module.exports = app => {
  const tasks = require("../controllers/task.controller.js");
  const router = require("express").Router();

  router.get("/", tasks.findAll);
  router.post("/", tasks.create);
  router.get("/:id", tasks.findOne);
  router.put("/:id", tasks.update);
  router.delete("/:id", tasks.delete);

  app.use('/tasques', router);
};