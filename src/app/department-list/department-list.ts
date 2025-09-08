import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartmentService, Department } from '../department.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-department-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './department-list.html',
  styleUrl: './department-list.css'
})
export class DepartmentList {
  departments: Department[] = [];
  searchTerm: string = '';

  constructor(private departmentService: DepartmentService, private router: Router) {
    this.loadDepartments();
  }

  loadDepartments() {
    this.departmentService.getDepartments().subscribe((data) => {
      this.departments = data;
    });
  }

  filteredDepartments() {
    return this.departments.filter(dept =>
      dept.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  onEdit(dept: Department) {
    this.router.navigate(['/department/edit', dept.id]);
  }

  onDelete(dept: Department) {
    if (confirm(`Delete department ${dept.name}?`)) {
      this.departmentService.deleteDepartment(dept.id).subscribe(() => {
        this.loadDepartments();
      });
    }
  }

  onAdd() {
    this.router.navigate(['/department/add']);
  }
}
