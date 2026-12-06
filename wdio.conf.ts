import path from 'path';
import dotenv from 'dotenv';


dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const appPath = path.resolve(
  process.cwd(),
  process.env.APP_PATH || './mobile-tests/apps/Android-MyDemoAppRN.apk'
);

const androidCapabilities: WebdriverIO.Capabilities = {
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Device',
  'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION || '14',
  'appium:app': appPath,
  'appium:appWaitActivity': '*',
  'appium:autoGrantPermissions': true,
  'appium:newCommandTimeout': 120,
};

if (process.env.ANDROID_UDID) {
  androidCapabilities['appium:udid'] = process.env.ANDROID_UDID;
}

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./mobile-tests/specs/**/*.spec.ts'],
  maxInstances: 1,
  capabilities: [androidCapabilities],
  logLevel: 'warn',
  waitforTimeout: 15000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 2,
  hostname: process.env.APPIUM_HOST || '127.0.0.1',
  port: Number(process.env.APPIUM_PORT || 4723),
  services: [
    [
      'appium',
      {
        command: 'appium',
        args: {
          address: process.env.APPIUM_HOST || '127.0.0.1',
          port: Number(process.env.APPIUM_PORT || 4723),
        },
      },
    ],
  ],
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 90000,
  },
};
