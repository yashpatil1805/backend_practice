import { Employee } from "../models/Employee.js";
import { IEmployeeRepository } from "../interfaces/IEmployeeRepository.js";
import { EmailService } from "./EmailService.js";
import { IReportGenerator } from "../interfaces/IReportGenerator.js";

export class EmployeeService {
    constructor(
        private employeeRepository: IEmployeeRepository,
        private emailService: EmailService,
        private reportGenerator: IReportGenerator[]
    ) {}
    createEmployee(employee: Employee) {
        this.employeeRepository.save(employee);
        this.emailService.sendEmail(employee, "Welcome!", "Welcome to the company!");
        this.reportGenerator.forEach(generator => generator.generateReport(employee));
    }
}