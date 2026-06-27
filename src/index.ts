import { Employee } from "./models/Employee.js";
import {EmployeeService} from "./services/EmployeeService.js";
import {MongoEmployeeRepository} from "./repositories/MongoEmployeeRepository.js";
import {EmailService} from "./services/EmailService.js";
import {PdfService} from "./services/PdfService.js";
import {ExcelService} from "./services/ExcelService.js";

const employeeService= new EmployeeService(
    new MongoEmployeeRepository(),
    new EmailService(),
    [
        new PdfService(),
        new ExcelService()
    ]
);

employeeService.createEmployee(
    new Employee(
        1,
        "Yash",
        "yash@test.com"
    )
);


