import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthFormComponent, AuthFormData } from '../../shared/components/auth-form/auth-form.component';
import { AuthPanelComponent, Testimonial } from '../../shared/components/auth-panel/auth-panel.component';
import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-sign-in',
    standalone: true,
    imports: [RouterModule, AuthFormComponent, AuthPanelComponent],
    templateUrl: './signin.component.html',
})
export class SignInComponent {
    protected loading = false;
    protected serverError = '';

    protected pills: string[] = ['Analytics', 'Finance', 'Automation', 'Security'];

    protected testimonials: Testimonial[] = [
        {
            quote: 'O Lumen reduziu em 60% o tempo que perdíamos consolidando relatórios manuais.',
            name: 'Ana Souza',
            role: 'CFO · Grupo Nexus',
            initials: 'AS',
        },
        {
            quote: 'Nunca foi tão fácil acompanhar o desempenho do time em tempo real. O Lumen virou parte do nosso dia a dia.',
            name: 'Rafael Mendes',
            role: 'Head de Operações · Vortex Tech',
            initials: 'RM',
        },
        {
            quote: 'A automação de processos financeiros que o Lumen oferece nos poupou horas de trabalho toda semana.',
            name: 'Camila Torres',
            role: 'Diretora Financeira · Alphaline',
            initials: 'CT',
        },
        {
            quote: 'Implementamos o Lumen em menos de um dia. A curva de aprendizado é quase zero.',
            name: 'Bruno Leal',
            role: 'CTO · Stackforge',
            initials: 'BL',
        },
    ];

    constructor(
        private authService: AuthService,
        private router: Router,
    ) {}

    protected onSubmit(data: AuthFormData): void {
        this.loading = true;
        this.serverError = '';

        this.authService.login(data.email, data.password).subscribe({
            next: () => {
                this.loading = false;
                this.router.navigate(['/dashboard']);
            },
            error: (err) => {
                this.loading = false;
                this.serverError = err.message;
            },
        });
    }
}
