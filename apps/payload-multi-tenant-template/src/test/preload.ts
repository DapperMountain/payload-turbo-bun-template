import { prepareEnvForConfig } from '../../config/app/helpers/prepare-env'

prepareEnvForConfig()

/**
 * `PAYLOAD_TEST_MODE=unit` skips Payload boot for suites that only exercise pure functions.
 * Prefer an explicit env flag over path heuristics so mixed argv never silently skips boot.
 */
if (process.env.PAYLOAD_TEST_MODE !== 'unit') {
  await import('./config')
}
