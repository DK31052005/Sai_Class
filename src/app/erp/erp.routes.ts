import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Dashboard } from './dashboard/dashboard';
import { StudentList } from './students/student-list/student-list';
import { StudentForm } from './students/student-form/student-form';

export const erpRoutes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: Dashboard },
            { path: 'students', component: StudentList },
            { path: 'students/new', component: StudentForm },
            // Other modules will be added here
        ]
    }
];
