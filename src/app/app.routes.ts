import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'sign-in', pathMatch: 'full' },
    {
        path: 'sign-in',
        loadComponent: () =>
            import('./pages/sign-in/signin.component').then((m) => m.SignInComponent),
    },
    {
        path: 'sign-up',
        loadComponent: () =>
            import('./pages/sign-up/signup.component').then((m) => m.SignUpComponent),
    },
    {
        path: 'forgot-password',
        loadComponent: () =>
            import('./pages/forgot-password/forgotpassword.component').then((m) => m.ForgotPasswordComponent),
    },
    { path: '**', redirectTo: 'sign-in' },
];
