import {Employee} from "../models/Employee.js";

export interface IEmployeeRepository {
    save(employee: Employee): void;
}
