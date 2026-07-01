const Employee = require("../models/Employee");

const createEmployee = async (employeeData) => {
  const employee = await Employee.create(employeeData);

  return employee;
};

const getAllEmployees = async () => {
  const employees = await Employee.find().sort({ createdAt: -1 });

  return employees;
};

const getEmployeeById = async (id) => {
  const employee = await Employee.findById(id);
  return employee;
};

const updateEmployee = async (id, employeeData) => {
  const employee = await Employee.findByIdAndUpdate(id, employeeData, {
    new: true,
    runValidators: true,
  });
  return employee;
};

const deleteEmployee = async (id) => {
  const employee = await Employee.findByIdAndDelete(id);
  return employee;
};

module.exports = {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
