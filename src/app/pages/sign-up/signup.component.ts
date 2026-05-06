import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthFormComponent, AuthFormData } from '../../shared/components/auth-form/auth-form.component';
import { AuthPanelComponent, Testimonial } from '../../shared/components/auth-panel/auth-panel.component';
import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-sign-up',
    standalone: true,
    imports: [RouterModule, AuthFormComponent, AuthPanelComponent],
    templateUrl: './signup.component.html',
})
export class SignUpComponent {
    protected loading = false;
    protected serverError = '';

    protected pills: string[] = ['Analytics', 'Finance', 'Automation', 'Security'];

    protected testimonials: Testimonial[] = [
        {
            quote: 'Em menos de uma hora já tínhamos o time todo configurado e operando no Lumen.',
            name: 'Lucas Ferreira',
            role: 'COO · Nexbridge',
            initials: 'LF',
        },
        {
            quote: 'A melhor decisão que tomamos foi centralizar tudo no Lumen. Visibilidade total, zero planilha.',
            name: 'Marina Costa',
            role: 'CEO · Orbita Labs',
            initials: 'MC',
        },
        {
            quote: 'O suporte e a documentação são excelentes. Conseguimos escalar sem precisar de treinamento extra.',
            name: 'Diego Alves',
            role: 'Head de Produto · Pulsar',
            initials: 'DA',
        },
    ];

    constructor(
        private authService: AuthService,
        private router: Router,
    ) {}

    protected onSubmit(data: AuthFormData): void {
        this.loading = true;
        this.serverError = '';

        this.authService.register(data.name!, data.email, data.password).subscribe({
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
