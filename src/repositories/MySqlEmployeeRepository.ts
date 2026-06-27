import {Employee} from "../models/Employee.js";
import {IEmployeeRepository} from "../interfaces/IEmployeeRepository.js";

export class MySqlEmployeeRepository implements IEmployeeRepository {
    save(employee: Employee): void {
        // Implementation for saving the employee to a MySQL database
        console.log(`Saving employee ${employee.name} to MySQL database.`);
    }
}