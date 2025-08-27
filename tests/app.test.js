// Test file for Ruten Medical Application

const RutenMedicalApp = require('../src/app');

describe('RutenMedicalApp', () => {
  test('should create an instance of the application', () => {
    const app = new RutenMedicalApp();
    expect(app).toBeInstanceOf(RutenMedicalApp);
  });

  test('should have correct name and version', () => {
    const app = new RutenMedicalApp();
    expect(app.name).toBe('Ruten Medical Application');
    expect(app.version).toBe('1.0.0');
  });
});