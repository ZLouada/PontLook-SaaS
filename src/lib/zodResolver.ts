import type { FieldErrors, FieldValues, Resolver } from 'react-hook-form';
import type { ZodType } from 'zod';

/**
 * Minimal Zod v4 resolver for react-hook-form.
 *
 * `@hookform/resolvers` 3.x expects Zod v3's `error.errors` array, while Zod v4
 * exposes `error.issues` and throws the raw ZodError. This adapter uses
 * `safeParseAsync` and maps issues into react-hook-form's error shape.
 */
export function zodResolver<TFieldValues extends FieldValues>(
  schema: ZodType<TFieldValues, any, any>
): Resolver<TFieldValues> {
  return async (values) => {
    const result = await schema.safeParseAsync(values);

    if (result.success) {
      return { values: result.data, errors: {} };
    }

    const errors: Record<string, { type: string; message: string }> = {};

    for (const issue of result.error.issues) {
      const path = issue.path.map(String).join('.') || 'root';
      if (!errors[path]) {
        errors[path] = {
          type: issue.code,
          message: issue.message,
        };
      }
    }

    return {
      values: {},
      errors: errors as FieldErrors<TFieldValues>,
    };
  };
}

export default zodResolver;
