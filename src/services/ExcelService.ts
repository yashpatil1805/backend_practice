import {Employee} from "../models/Employee.js";
import {IReportGenerator} from "../interfaces/IReportGenerator.js";

export class ExcelService implements IReportGenerator {       
    generateReport(employee: Employee): void {
        // Excel report generation logic here
        console.log(`Generating Excel report for employee ${employee.name}.`);
    }
}