const User = require('../models/User'); // ✅ go up one level

// Get all users
exports.getUser = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Server error" });
  }
};

// Add a new user
exports.postUser = async (req, res) => {
  const { title, amount } = req.body;
  try {
    const newUser = new User({ title, amount }); 
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

exports.deleteUser = async (req, res) => {
  const id = req.params.id;

  try {
    const deleted = await User.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "person not found" });
    }
    res.status(204).json({ message: "person deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

exports.updateUser = async (req, res) => {
  const { title, amount } = req.body;
  const id = req.params.id;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { title, amount },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "person not found" });
    }
    res.json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
