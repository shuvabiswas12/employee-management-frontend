import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmployeeService, Employee } from '../employee.service';
import { DepartmentService, Department } from '../department.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-employee-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm {
  departments: Department[] = [];
  employee: Employee = {
    name: '',
    email: '',
    departmentId: 0,
    destination: '',
    phoneNumber: '',
    address: '',
    dateOfBirth: ''
  };
  isEdit: boolean = false;
  submitted: boolean = false;

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.loadDepartments();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.employeeService.getEmployee(+id).subscribe(emp => {
        this.employee = emp;
      });
    }
  }

  loadDepartments() {
    this.departmentService.getDepartments().subscribe((data) => {
      this.departments = data;
    });
  }

  onSubmit() {
    this.submitted = true;
    if (!this.employee.name?.trim() || !this.employee.email?.trim()) {
      return;
    }

    if (this.isEdit && this.employee.id) {
      this.employeeService.updateEmployee(this.employee.id, this.employee).subscribe(() => {
        alert('Employee updated!');
        this.router.navigate(['/']);
      });
    } else {
      this.employeeService.addEmployee(this.employee).subscribe(() => {
        alert('Employee added!');
        this.router.navigate(['/']);
      });
    }
  }

  onCancel() {
    this.router.navigate(['/']);
  }
}
