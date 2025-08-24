const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.createUser = async (req, res) => {
  const { name, email, password, isAdmin } = req.body;

  const hashedPassword = bcrypt.hashSync(password, 10);
  const user = new User({ name, email, password: hashedPassword, isAdmin });
  
  await user.save();
  res.status(201).json(user);
};

exports.updateUser = async (req, res) => {
  const { name, email, password, isAdmin } = req.body;
  const user = await User.findById(req.params.id);

  if (!user) return res.status(404).json({ message: 'User not found' });

  user.name = name ?? user.name;
  user.email = email ?? user.email;
  if (password) user.password = bcrypt.hashSync(password, 10);
  user.isAdmin = isAdmin ?? user.isAdmin;

  await user.save();
  res.json(user);
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
};
