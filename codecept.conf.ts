import { setHeadlessWhen } from '@codeceptjs/configure';

// NOTE: set headless when running in CI with an env var, convenience helper
setHeadlessWhen(process.env.HEADLESS);

const config = {
  tests: './tests/**/*.spec.ts',
  timeout: 10000,
  output: './output',
  helpers: {
    Playwright: {
      url: 'https://www.saucedemo.com',
      show: true,
      browser: 'chromium',
      waitForNavigation: 'load',
    },
    REST: {
      endpoint: 'https://reqres.in',
      defaultHeaders: {
        'Content-Type': 'application/json'
      }
    }
  },
  include: {
    I: './steps_file.ts'
  },
  bootstrap: null,
  mocha: {},
  name: 'saucedemo-codeceptjs',
  plugins: {
    allure: {
      enabled: true
    },
    retryFailedStep: {
      enabled: false
    }
  },
  mocha: {},
  playwright: {
    url: 'https://www.saucedemo.com'
  }
};

export default config;
