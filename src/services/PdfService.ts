import {Employee} from "../models/Employee.js";
import {IReportGenerator} from "../interfaces/IReportGenerator.js";

export class PdfService implements IReportGenerator {
    generateReport(employee: Employee) {
        // PDF report generation logic here
        console.log(`Generating PDF report for employee ${employee.name}.`);
    }
}