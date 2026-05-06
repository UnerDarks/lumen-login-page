import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface AuthError {
    message: string;
}

const MOCK_USERS: { email: string; password: string; name: string }[] = [
    { email: 'demo@lumen.com', password: 'senha123', name: 'Demo User' },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    currentUser$ = this.currentUserSubject.asObservable();

    get currentUser(): User | null {
        return this.currentUserSubject.value;
    }

    get isLoggedIn(): boolean {
        return this.currentUserSubject.value !== null;
    }

    login(email: string, password: string): Observable<User> {
        const found = MOCK_USERS.find(
            (u) => u.email === email && u.password === password,
        );

        if (!found) {
            return throwError(() => ({ message: 'Email ou senha incorretos.' })).pipe(delay(1000));
        }

        const user: User = { id: crypto.randomUUID(), name: found.name, email };
        return of(user).pipe(
            delay(1500),
            tap((u) => this.currentUserSubject.next(u)),
        );
    }

    register(name: string, email: string, password: string): Observable<User> {
        const exists = MOCK_USERS.find((u) => u.email === email);

        if (exists) {
            return throwError(() => ({ message: 'Este email já está em uso.' })).pipe(delay(1000));
        }

        MOCK_USERS.push({ email, password, name });
        const user: User = { id: crypto.randomUUID(), name, email };
        return of(user).pipe(
            delay(1500),
            tap((u) => this.currentUserSubject.next(u)),
        );
    }

    forgotPassword(email: string): Observable<void> {
        return of(undefined).pipe(delay(1500));
    }

    logout(): void {
        this.currentUserSubject.next(null);
    }
}
