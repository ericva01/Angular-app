import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Student } from './student/student';
import { Component } from '@angular/core';
import { Dashboard } from './dashboard/dashboard';


export const routes: Routes = [
    {path: '', component: Home},
    {path: 'student', component: Student},
    {path: 'dashboard', component: Dashboard}
];

