import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const phone = control.value;
    if (!phone) return null;

    // Clean phone number
    const cleaned = phone.replace(/\s/g, '');
    const phoneRegex = /^(77|78|76|70|75)\d{7}$/;

    return phoneRegex.test(cleaned) ? null : { invalidPhone: true };
  };
}

export function differentPhoneValidator(currentPhone: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const destination = control.get('destination')?.value;
    if (!destination || !currentPhone) return null;

    const cleanedDestination = destination.replace(/\s/g, '');
    const cleanedCurrent = currentPhone.replace(/\s/g, '');

    return cleanedDestination === cleanedCurrent ? { samePhone: true } : null;
  };
}