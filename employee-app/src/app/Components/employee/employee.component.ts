import { Component, ElementRef, inject, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeService } from '../../Services/employee.service';
import { Employee } from '../../Models/employee';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css',
})
export class EmployeeComponent implements OnInit{
  @ViewChild('myModal') model: ElementRef | undefined;

  empService =inject(EmployeeService)
  employeeList :Employee []=[];


  ngOnInit(): void {
    this.setFormState();
    this.getEmployees();
  }

  employeeform: FormGroup = new FormGroup({});
  constructor(private fb: FormBuilder) {

  }

  openModal() {

    const empModal = document.getElementById('myModal');
    if (empModal != null) {
      empModal.style.display = 'block';
    }
  }
  closeModal() {
    if (this.model != null) {
      this.model.nativeElement.style.display = 'none';
       this.setFormState();

    }
  }
  setFormState(){

    this.employeeform= this.fb.group({
      id: [0],
      name: ['', [Validators.required]],
      email: ['', [Validators.required]],
      mobile: ['', [Validators.required]],
      age: ['', [Validators.required]],
      salary: ['', [Validators.required]],
      status: [false, [Validators.required]],
    })
  }

  formValues :any
  onSubmit(){
    console.log(this.employeeform.value);
    if(this.employeeform.invalid){
      alert('please fill all field correctly');
      return;
    }
    if(this.employeeform.value.id==0){
  this.formValues=this.employeeform.value
    this.empService.saveEmployee(this.formValues).subscribe((res)=>{
       
        alert('Employee Added Successfully');
        this.getEmployees();
        this.employeeform.reset();
        this.closeModal();
      });
    }
    else{
  this.formValues=this.employeeform.value
    this.empService.updateEmployee(this.formValues).subscribe((res)=>{
       
        alert('Employee Updated Successfully');
        this.getEmployees();
        this.employeeform.reset();
        this.closeModal();
      });
    }
      }
    
  

  getEmployees(){
    this.empService.getAllEmployees().subscribe((res)=>{
      this.employeeList=res;
    });
  }

updateEmployee(employee :Employee){
   this.openModal();
   this.employeeform.patchValue(employee);   
}
deleteEmployee(employee : Employee){
  const Isconfirm=confirm("Are you sure you want to delete this Employee "+ employee.name)
  if(Isconfirm){
 this.empService.deleteEmployee(employee.id).subscribe((res)=>{
    alert("EMployee Deleted Sucessfully");
    this.getEmployees();
  });
 

}
}
}
