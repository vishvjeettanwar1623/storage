import type { StoredElement } from '../../types/element';
import { OtpInputDemo } from './demo';
import code from './OtpInput.tsx?raw';

export const otpInputElement: StoredElement = {
  id: 'otp-input',
  name: 'OTP Input',
  category: 'Components',
  description: 'Six-digit verification input with auto-advance, backspace jump, clipboard paste support, and live completion readout.',
  dependencies: [],
  files: [{ name: 'OtpInput.tsx', language: 'tsx', code }],
  component: OtpInputDemo,
  defaultStage: 'light',
};
