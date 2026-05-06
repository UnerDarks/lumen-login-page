import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
    AbstractControl,
    FormBuilder,
    FormGroup,
    ReactiveFormsModule,
    ValidationErrors,
    Validators,
} from '@angular/forms';
import { RouterModule } from '@angular/router';

export interface AuthFormData {
    name?: string;
    email: string;
    password: string;
    confirmPassword?: string;
    rememberMe: boolean;
}

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirm = control.get('confirmPassword')?.value;
    if (!confirm) return null;
    return password === confirm ? null : { passwordMismatch: true };
}

@Component({
    selector: 'app-auth-form',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule, RouterModule],
    templateUrl: './auth-form.component.html',
})
export class AuthFormComponent implements OnInit {
    @Input() title: string = '';
    @Input() titleHighlight: string = '';
    @Input() subtitle: string = '';
    @Input() submitLabel: string = 'Entrar';
    @Input() loading: boolean = false;
    @Input() serverError: string = '';

    @Input() showNameField: boolean = false;
    @Input() showConfirmPassword: boolean = false;
    @Input() showRememberMe: boolean = true;
    @Input() showSocialLogin: boolean = true;

    @Input() footerText: string = 'Não tem conta?';
    @Input() footerLinkLabel: string = 'Criar conta';
    @Input() footerLinkPath: string = '/sign-up';

    @Output() formSubmit = new EventEmitter<AuthFormData>();

    protected form!: FormGroup;
    protected showPassword = false;
    protected showConfirmPasswordText = false;

    constructor(private fb: FormBuilder) {}

    ngOnInit(): void {
        this.form = this.fb.group(
            {
                ...(this.showNameField && {
                    name: ['', [Validators.required, Validators.minLength(3)]],
                }),
                email: ['', [Validators.required, Validators.email]],
                password: ['', [Validators.required, Validators.minLength(8)]],
                ...(this.showConfirmPassword && {
                    confirmPassword: ['', Validators.required],
                }),
                rememberMe: [false],
            },
            {
                validators: this.showConfirmPassword ? passwordMatchValidator : null,
            },
        );
    }

    protected get f() {
        return this.form.controls;
    }

    protected fieldError(field: string): string {
        const control = this.f[field];
        if (!control || !control.invalid || !control.touched) return '';
        if (control.errors?.['required']) return 'Campo obrigatório.';
        if (control.errors?.['email']) return 'Informe um email válido.';
        if (control.errors?.['minlength']) {
            const min = control.errors['minlength'].requiredLength;
            return `Mínimo de ${min} caracteres.`;
        }
        return '';
    }

    protected get confirmPasswordError(): string {
        if (!this.f['confirmPassword']?.touched) return '';
        if (this.f['confirmPassword']?.errors?.['required']) return 'Campo obrigatório.';
        if (this.form.errors?.['passwordMismatch']) return 'As senhas não coincidem.';
        return '';
    }

    protected onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.formSubmit.emit(this.form.value as AuthFormData);
    }
}
