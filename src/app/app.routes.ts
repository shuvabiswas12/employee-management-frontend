import { Routes } from '@angular/router';
import { EmployeeList } from './employee-list/employee-list';
import { EmployeeForm } from './employee-form/employee-form';
import { DepartmentList } from './department-list/department-list';
import { DepartmentForm } from './department-form/department-form';

export const routes: Routes = [
  { path: '', component: EmployeeList },
  { path: 'employee/add', component: EmployeeForm },
  { path: 'employee/edit/:id', component: EmployeeForm },
  { path: 'departments', component: DepartmentList },
  { path: 'department/add', component: DepartmentForm },
  { path: 'department/edit/:id', component: DepartmentForm },
];
