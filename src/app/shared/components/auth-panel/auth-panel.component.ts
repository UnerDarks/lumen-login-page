import { CommonModule } from '@angular/common';
import { Component, Input, NgZone, OnDestroy, OnInit } from '@angular/core';

export interface Testimonial {
    quote: string;
    name: string;
    role: string;
    initials: string;
}

@Component({
    selector: 'app-auth-panel',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './auth-panel.component.html',
})
export class AuthPanelComponent implements OnInit, OnDestroy {
    @Input() brandName: string = '';
    @Input() headline: string = '';
    @Input() description: string = '';
    @Input() pills: string[] = [];
    @Input() testimonials: Testimonial[] = [];

    protected currentIndex: number = 0;
    protected visible: boolean = true;

    private interval: ReturnType<typeof setInterval> | null = null;

    constructor(private ngZone: NgZone) {}

    get currentTestimonial(): Testimonial {
        return this.testimonials[this.currentIndex];
    }

    ngOnInit(): void {
        if (this.testimonials.length <= 1) return;

        this.ngZone.run(() => {
            this.interval = setInterval(() => {
                this.visible = false;
                setTimeout(() => {
                    this.currentIndex = (this.currentIndex + 1) % this.testimonials.length;
                    this.visible = true;
                }, 400);
            }, 4000);
        });
    }

    ngOnDestroy(): void {
        if (this.interval) clearInterval(this.interval);
    }
}
