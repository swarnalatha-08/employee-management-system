const employeeService = require("../services/employee.service");
const asyncHandler = require("..//utils/asyncHandler");
const ApiError = require("../utils/apiError");

const createEmployee = asyncHandler(async (req, res) => {
  const employee = await employeeService.createEmployee(req.body);

  res.status(201).json({
    success: true,
    message: "Employee created successfully",
    data: employee,
  });
});

const getAllEmployees = asyncHandler(async (req, res) => {
  const employees = await employeeService.getAllEmployees();

  res.status(200).json({
    success: true,
    count: employees.length,
    data: employees,
  });
});

const getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await employeeService.getEmployeeById(req.params.id);

  if (!employee) {
    throw new ApiError(404, "Employee not found");
  }

  res.status(200).json({ success: true, data: employee });
});

const updateEmployee = asyncHandler(async (req, res) => {
  const employee = await employeeService.updateEmployee(
    req.params.id,
    req.body,
  );
  if (!employee) {
    throw new ApiError(404, "Employee not found");
  }
  return res.status(200).json({
    success: true,
    message: "Employee updated successfully",
    data: employee,
  });
});

const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await employeeService.deleteEmployee(req.params.id);
  if (!employee) {
    throw new ApiError(404, "Employee not found");
  }
  return res
    .status(200)
    .json({ success: true, message: "Employee deleted successfully" });
});

module.exports = {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
