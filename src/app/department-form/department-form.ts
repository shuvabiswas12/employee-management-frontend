import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DepartmentService, Department } from '../department.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-department-form',
  imports: [FormsModule],
  templateUrl: './department-form.html',
  styleUrl: './department-form.css'
})
export class DepartmentForm {
  department: Department = { id: 0, name: '' };
  isEdit: boolean = false;

  constructor(
    private departmentService: DepartmentService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.departmentService.getDepartment(+id).subscribe(dept => {
        this.department = dept;
      });
    }
  }

  onSubmit() {
    if (this.isEdit && this.department.id) {
      this.departmentService.updateDepartment(this.department.id, this.department).subscribe(() => {
        alert('Department updated!');
        this.router.navigate(['/departments']);
      });
    } else {
      this.departmentService.addDepartment(this.department).subscribe(() => {
        alert('Department added!');
        this.router.navigate(['/departments']);
      });
    }
  }

  onCancel() {
    this.router.navigate(['/departments']);
  }
}
