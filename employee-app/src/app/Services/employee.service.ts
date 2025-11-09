import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { Employee } from '../Models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl="https://localhost:7058/api/Employees";
  constructor() { }

  http=inject(HttpClient);

  getAllEmployees(){
return this.http.get<Employee[]>(this.apiUrl);
  }

  saveEmployee(data:any){
    return this.http.post(this.apiUrl,data);
  }
updateEmployee(employee:Employee){
return this.http.put(`${this.apiUrl}/${employee.id}`, employee)
}
  deleteEmployee(id:number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
