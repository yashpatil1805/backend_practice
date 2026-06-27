import { Employee } from "./entities/Employee.js";
import { EmployeeService } from "./services/EmployeeService.js";
const service = new EmployeeService();
service.createEmployee(new Employee(1, "John Doe", "john.doe@example.com"));
