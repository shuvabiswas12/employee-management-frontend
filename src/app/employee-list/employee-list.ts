import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EmployeeService, Employee } from '../employee.service';
import { DepartmentService, Department } from '../department.service';
import { Router } from '@angular/router';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Component({
  standalone: true,
  selector: 'app-employee-list',
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  employees: Employee[] = [];
  departments: Department[] = [];
  searchTerm: string = '';
  sortField: string = '';
  sortAsc: boolean = true;

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private router: Router
  ) {
    this.loadEmployees();
    this.loadDepartments();
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe((data) => {
      this.employees = data;
    });
  }

  loadDepartments() {
    this.departmentService.getDepartments().subscribe((data) => {
      this.departments = data;
    });
  }

  getDepartmentName(departmentId: number): string {
    return this.departments.find((d) => d.id === departmentId)?.name || '';
  }

  filteredEmployees() {
    let filtered = this.employees.filter((emp) =>
      Object.values(emp).some(
        (val) => val && val.toString().toLowerCase().includes(this.searchTerm.toLowerCase())
      )
    );
    if (this.sortField) {
      filtered = filtered.sort((a, b) => {
        const valA = (a as any)[this.sortField]?.toString().toLowerCase() || '';
        const valB = (b as any)[this.sortField]?.toString().toLowerCase() || '';
        if (valA < valB) return this.sortAsc ? -1 : 1;
        if (valA > valB) return this.sortAsc ? 1 : -1;
        return 0;
      });
    }
    return filtered;
  }

  sortBy(field: string) {
    if (this.sortField === field) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortField = field;
      this.sortAsc = true;
    }
  }

  onEdit(emp: Employee) {
    this.router.navigate(['/employee/edit', emp.id]);
  }

  onDelete(emp: Employee) {
    if (confirm(`Delete employee ${emp.name}?`)) {
      this.employeeService.deleteEmployee(emp.id!).subscribe(() => {
        this.loadEmployees();
      });
    }
  }

  async onGenerateCV(emp: Employee) {
    const doc = new jsPDF();
    const logoUrl = '/public/logo.png';
    const logoImg = await this.getImageBase64(logoUrl);
    if (logoImg) {
      doc.addImage(logoImg, 'PNG', 80, 10, 50, 20);
    }
    doc.setFontSize(18);
    doc.text('Curriculum Vitae', 105, 40, { align: 'center' });
    doc.setFontSize(12);
    autoTable(doc, {
      startY: 50,
      head: [['Field', 'Details']],
      body: [
        ['Name', emp.name],
        ['Designation', emp.destination],
        ['Department', this.getDepartmentName(emp.departmentId)],
        ['Email', emp.email],
        ['Phone', emp.phoneNumber],
        ['Address', emp.address],
        ['Date of Birth', emp.dateOfBirth],
      ],
      theme: 'grid',
      headStyles: { fillColor: [41, 128, 185] },
      styles: { fontSize: 12 },
    });
    doc.save(`${emp.name}_CV.pdf`);
  }

  async getImageBase64(url: string): Promise<string | null> {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return (await this.blobToBase64(blob)) as string;
    } catch {
      return null;
    }
  }

  blobToBase64(blob: Blob): Promise<string | ArrayBuffer | null> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  onAdd() {
    this.router.navigate(['/employee/add']);
  }
}
