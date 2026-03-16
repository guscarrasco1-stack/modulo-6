const router = require("express").Router();

const auth = require("../middlewares/authMiddleware");

const {
  getUsers,
  getUser,
  updateUser,
  deleteUser
} = require("../controllers/userController");

router.get("/", auth, getUsers);
router.get("/:id", auth, getUser);
router.put("/:id", auth, updateUser);
router.delete("/:id", auth, deleteUser);

module.exports = router;