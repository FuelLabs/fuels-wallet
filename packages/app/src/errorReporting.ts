import posthog from 'posthog-js/dist/module.no-external';
import {
  APP_VERSION,
  IS_CRX_POPUP,
  IS_DEVELOPMENT,
  VITE_POSTHOG_HOST,
  VITE_POSTHOG_KEY,
} from '~/config';
import { setErrorReporter } from '~/systems/Error/utils/captureException';

if (IS_CRX_POPUP && !IS_DEVELOPMENT && VITE_POSTHOG_KEY) {
  posthog.init(VITE_POSTHOG_KEY, {
    api_host: VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: false,
    capture_exceptions: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_performance: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_web_experiments: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    person_profiles: 'never',
    persistence: 'memory',
    save_referrer: false,
    save_campaign_params: false,
  });
  posthog.register({ release: APP_VERSION });
  setErrorReporter((error, properties) =>
    posthog.captureException(error, properties)
  );
}
