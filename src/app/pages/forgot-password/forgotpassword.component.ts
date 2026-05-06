import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthPanelComponent, Testimonial } from '../../shared/components/auth-panel/auth-panel.component';
import { ForgotPasswordFormComponent } from '../../shared/components/forgot-password-form/forgot-password-form.component';
import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-forgot-password',
    standalone: true,
    imports: [RouterModule, AuthPanelComponent, ForgotPasswordFormComponent],
    templateUrl: './forgotpassword.component.html',
})
export class ForgotPasswordComponent {
    protected loading = false;
    protected success = false;
    protected serverError = '';

    protected pills: string[] = ['Analytics', 'Finance', 'Automation', 'Security'];

    protected testimonials: Testimonial[] = [
        {
            quote: 'A segurança do Lumen nos dá tranquilidade total. Nunca tivemos nenhum incidente.',
            name: 'Patricia Nunes',
            role: 'CISO · DataVault',
            initials: 'PN',
        },
        {
            quote: 'Recuperamos o acesso em minutos. O suporte do Lumen é excepcional.',
            name: 'Thiago Ramos',
            role: 'IT Manager · Foresight',
            initials: 'TR',
        },
    ];

    constructor(private authService: AuthService) {}

    protected onSubmit(email: string): void {
        this.loading = true;
        this.serverError = '';

        this.authService.forgotPassword(email).subscribe({
            next: () => {
                this.loading = false;
                this.success = true;
            },
            error: (err) => {
                this.loading = false;
                this.serverError = err.message;
            },
        });
    }
}
