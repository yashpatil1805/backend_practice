import {Employee} from "../models/Employee.js";
import {IEmployeeRepository} from "../interfaces/IEmployeeRepository.js";

export class MongoEmployeeRepository implements IEmployeeRepository {
    save(employee: Employee): void {
        // Implementation for saving the employee to a MongoDB database
        console.log(`Saving employee ${employee.name} to MongoDB database.`);
    }
}