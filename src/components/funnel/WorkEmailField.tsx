import { forwardRef, useState } from 'react';
import { Mail } from '@/components/icons';
import { workEmailSchema } from '@/lib/workEmail';
import { fieldLabel, inputError, inputNormal } from './formStyles';

type Props = {
  id: string;
  isAr: boolean;
  value: string;
  showError: boolean;
  onChange: (value: string) => void;
  onBlur?: () => void;
};

const WorkEmailField = forwardRef<HTMLInputElement, Props>(function WorkEmailField(
  { id, isAr, value, showError, onChange, onBlur }, ref
) {
  const [touched, setTouched] = useState(false);
  const result = workEmailSchema.safeParse(value);
  const invalid = (touched || showError) && !result.success;
  const personal = result.error?.issues.some(issue => issue.code === 'custom');
  const hint = isAr ? 'استخدم بريد مؤسستك. لا نقبل البريد الشخصي أو المؤقت.' : 'Use your organization’s domain. Personal and temporary emails aren’t accepted.';
  const error = personal
    ? (isAr ? 'استخدم بريد العمل بدلاً من البريد الشخصي أو المؤقت.' : 'Switch to your work email. Personal and temporary addresses aren’t accepted.')
    : (isAr ? 'أدخل بريد عمل صالحًا مثل name@company.sa' : 'Enter a valid work email, like name@company.sa.');

  return (
    <div>
      <label htmlFor={id} className={`${fieldLabel} mb-2`}>
        {isAr ? 'البريد الإلكتروني للعمل' : 'Work email'} <span aria-hidden className="text-rose-600">*</span>
      </label>
      <div className="relative" dir="ltr">
        <Mail size={18} className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${invalid ? 'text-rose-600' : 'text-neutral-500'}`} />
        <input ref={ref} id={id} name="workEmail" type="email" required autoComplete="email"
          autoCapitalize="none" spellCheck={false} value={value} placeholder="name@company.sa"
          aria-invalid={invalid} aria-describedby={`${id}-hint`}
          onChange={event => onChange(event.target.value)}
          onBlur={() => { setTouched(true); onBlur?.(); }}
          className={`${invalid ? inputError : inputNormal} pl-11 scroll-mt-32`} />
      </div>
      <p id={`${id}-hint`} aria-live="polite" className={`mt-2 text-xs leading-relaxed ${invalid ? 'font-medium text-rose-700' : 'text-neutral-600'}`}>
        {invalid ? error : hint}
      </p>
    </div>
  );
});

export default WorkEmailField;
