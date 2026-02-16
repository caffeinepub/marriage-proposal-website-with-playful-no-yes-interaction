# Deployment Guide

## Deployment Identifier

This application uses the deployment identifier: **`marry-me-vikas`**

This identifier is configured in `frontend/src/config/deploymentSlug.ts` and must comply with the following validation rules:
- Length: 5-50 characters
- Characters: lowercase letters, numbers, and hyphens only
- Must not start or end with a hyphen

## Redeploying the Application

To redeploy the application with the current configuration:

1. Ensure the deployment slug in `frontend/src/config/deploymentSlug.ts` is set to `marry-me-vikas`
2. Run the build and deployment process
3. After successful deployment, a public shareable URL will be generated

## Verifying Deployment

After deployment completes successfully:

1. Check that no domain/slug validation errors occurred during the build
2. Confirm that a public deployment link was generated
3. Test the public URL to ensure the proposal experience loads correctly
4. Share the public URL with the intended recipient

## Troubleshooting

If deployment fails with a domain validation error:
- Verify the `DEPLOYMENT_SLUG` constant in `frontend/src/config/deploymentSlug.ts` matches the required format
- Ensure the slug is exactly `marry-me-vikas` (lowercase, with hyphens)
- Check that no special characters or uppercase letters are present
- Confirm the slug length is between 5-50 characters

The validation logic runs automatically during app initialization and will log any configuration errors to the console.
