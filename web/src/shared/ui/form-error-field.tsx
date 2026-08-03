// form-error-field.tsx
import { FieldError } from './field';
import type { FieldError as ReactHookFormFieldError } from 'react-hook-form';

interface FormErrorFieldProps {
  id?: string;
  err: Array<ReactHookFormFieldError | undefined>;
  className?: string; // Allow className override
}

export const FormErrorField = ({
  id,
  err,
  className = 'text-red-300',
}: FormErrorFieldProps) => {
  // Filter out undefined errors for cleaner display
  const validErrors = err.filter(
    (e): e is ReactHookFormFieldError => e !== undefined,
  );

  if (validErrors.length === 0) return null;

  return <FieldError id={id} className={className} errors={validErrors} />;
};
