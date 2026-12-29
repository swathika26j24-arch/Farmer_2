export function getReminderSchemeId(response, schemes) {
  const schemeId = response?.notification?.request?.content?.data?.schemeId;
  if (typeof schemeId !== 'string' || !schemeId) {
    return null;
  }
  return schemes.some((scheme) => scheme.id === schemeId) ? schemeId : null;
}
