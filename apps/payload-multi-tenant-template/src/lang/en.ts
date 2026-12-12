/**
 * English (source locale).
 *
 * `custom` is Payload's project-translation namespace — runtime keys are `custom:…` in `t()`.
 * @see https://payloadcms.com/docs/configuration/i18n#custom-translations
 */
export default {
  custom: {
    roles: {
      SYSTEM_ADMIN: 'System administrator',
      SYSTEM_USER: 'System user',
      TENANT_ADMIN: 'Workspace administrator',
      TENANT_USER: 'Workspace user',
    },
    defaultTenant: 'Default workspace',
    frontend: {
      appName: 'Payload Multi-Tenant Template',
      logoAlt: 'Payload Multi-Tenant Template',
      welcome: 'Welcome',
      welcomeBack: 'Welcome back',
      signedInPrefix: 'Signed in as ',
      signedOutBlurb: 'Your new Payload + Tamagui stack is ready.',
      openAdmin: 'Open admin',
      documentation: 'Documentation',
      chooseLanguage: 'Choose language',
      tagline: 'Built with Payload CMS, Tamagui, and Bun',
    },
    meta: {
      title: 'Payload Multi-Tenant Template',
      description: 'Payload CMS multi-tenant template with Tamagui and Bun',
    },
  },
} as const
