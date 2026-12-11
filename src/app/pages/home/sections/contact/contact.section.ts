import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { I18nService } from '../../../../core/i18n/i18n.service';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { COMPANY } from '../../../../data/company';
import { SECTORS } from '../../../../data/sectors';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';

/**
 * Contact details and enquiry form. There is no backend yet, so sending opens the visitor's
 * email app with the message filled in. To use an API later, replace `send()`.
 */
@Component({
  selector: 'app-contact-section',
  imports: [RevealDirective, ReactiveFormsModule, IconComponent, ...I18N_PIPES],
  templateUrl: './contact.section.html',
  styleUrl: './contact.section.css',
})
export class ContactSection {
  private i18n = inject(I18nService);
  protected company = COMPANY;
  protected sectors = SECTORS;
  protected submitted = signal(false);
  protected sent = signal(false);

  protected form = inject(FormBuilder).nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    sector: [''],
    message: ['', Validators.required],
  });

  protected error(field: 'name' | 'email' | 'message'): string | null {
    const control = this.form.controls[field];
    if (control.valid || (!control.touched && !this.submitted())) return null;
    if (control.hasError('email')) return this.i18n.t('contact.form.invalidEmail');
    return this.i18n.t('contact.form.required', { field: this.i18n.t(`contact.form.${field}`) });
  }

  protected send(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      document.querySelector<HTMLElement>('.contact-form [aria-invalid="true"]')?.focus();
      return;
    }
    const { name, email, phone, sector, message } = this.form.getRawValue();
    const sectorName = SECTORS.find(s => s.id === sector)?.name.en ?? 'General enquiry';
    const subject = `${sectorName} — ${name}`;
    const body = `${message}\n\n${name}\n${email}${phone ? '\n' + phone : ''}`;
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    this.sent.set(true);
  }
}
