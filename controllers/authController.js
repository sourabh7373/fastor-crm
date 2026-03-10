const Employee = require("../models/Employee");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existing = await Employee.findOne({ email });
    if(existing) return res.status(400).json({ message: "Email already exists" });

    const employee = await Employee.create({ name, email, password });
    res.status(201).json({ 
      employee: { id: employee._id, name: employee.name, email: employee.email },
      token: generateToken(employee._id)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const employee = await Employee.findOne({ email });
    if(!employee) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await employee.comparePassword(password);
    if(!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    res.json({
      employee: { id: employee._id, name: employee.name, email: employee.email },
      token: generateToken(employee._id)
    });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};
