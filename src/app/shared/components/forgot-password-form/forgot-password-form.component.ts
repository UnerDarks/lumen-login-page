import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-forgot-password-form',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule, RouterModule],
    templateUrl: './forgot-password-form.component.html',
})
export class ForgotPasswordFormComponent {

    private readonly fb = inject(FormBuilder);

    @Input() loading: boolean = false;
    @Input() success: boolean = false;
    @Input() serverError: string = '';
    @Output() formSubmit = new EventEmitter<string>();

    protected form = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
    });


    protected get emailError(): string {
        const control = this.form.controls.email;
        if (!control.invalid || !control.touched) return '';
        if (control.errors?.['required']) return 'Campo obrigatório.';
        if (control.errors?.['email']) return 'Informe um email válido.';
        return '';
    }

    protected onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.formSubmit.emit(this.form.value.email!);
    }

    protected retry(): void {
        this.form.reset();
    }
}
