export function useFormErrors(errors : any) {
  const getError = (field : any) => {
    return errors?.[field] ?? null
  }

  const hasError = (field : any) => {
    return !!errors?.[field]
  }

  return { getError, hasError }
}