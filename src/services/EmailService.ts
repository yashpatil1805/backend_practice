import {Employee} from "../models/Employee.js";

export class EmailService{
    sendEmail(employee: Employee, subject: string, body: string){
        console.log(`Sending email to ${employee.email}: ${subject}`);
    }
}