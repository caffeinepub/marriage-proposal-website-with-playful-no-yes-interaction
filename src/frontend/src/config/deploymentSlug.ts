/**
 * Deployment identifier configuration - single source of truth for deployment slug
 * 
 * This slug is used as the deployment identifier and must comply with validation rules:
 * - Length: 5-50 characters
 * - Characters: lowercase letters, numbers, and hyphens only
 * - Must not start or end with a hyphen
 * 
 * Changing this value requires a redeploy to take effect.
 */

export const DEPLOYMENT_SLUG = "marry-me-vikas";

/**
 * Validates the deployment slug against platform requirements
 * @param slug - The deployment identifier to validate
 * @returns true if valid, false otherwise
 */
export function validateDeploymentSlug(slug: string): boolean {
  // Check length (5-50 characters)
  if (slug.length < 5 || slug.length > 50) {
    return false;
  }

  // Check characters (only lowercase letters, numbers, and hyphens)
  const validPattern = /^[a-z0-9-]+$/;
  if (!validPattern.test(slug)) {
    return false;
  }

  // Check that it doesn't start or end with a hyphen
  if (slug.startsWith('-') || slug.endsWith('-')) {
    return false;
  }

  return true;
}

/**
 * Validates the configured deployment slug on initialization
 * Throws an error if the slug is invalid to catch issues during build/runtime
 */
export function validateConfiguredSlug(): void {
  if (!validateDeploymentSlug(DEPLOYMENT_SLUG)) {
    throw new Error(
      `Invalid deployment slug: "${DEPLOYMENT_SLUG}". ` +
      `Must be 5-50 characters, contain only lowercase letters, numbers, and hyphens, ` +
      `and not start or end with a hyphen.`
    );
  }
}
