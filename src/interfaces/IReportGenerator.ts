import {Employee} from "../models/Employee.js";
 
export interface IReportGenerator {
    generateReport(employee: Employee): void;
}