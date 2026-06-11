/**
 * =====================================================
 * Helper Allure
 * =====================================================
 */

export const attachToReport = (name: string, content: unknown): void => {
  try {
    const allure = codeceptjs.container.plugins("allure");

    if (allure) {
      allure.addAttachment(name, JSON.stringify(content, null, 2), "application/json");
    }
  } catch {
    // Le reporting ne doit jamais faire échouer un test fonctionnel.
  }
};
