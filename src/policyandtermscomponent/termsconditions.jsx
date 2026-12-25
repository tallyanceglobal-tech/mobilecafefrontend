import LegalPage from './LegalPage';
import { BRAND } from '../config';

const N = BRAND.name;

const sections = [
  {
    title: 'Acceptance of Terms',
    intro: `By using ${N}'s services, website or apps, you agree to these Terms and Conditions. If you do not agree with any part, please do not use our services. We may modify these terms at any time; continued use means you accept the changes, and we will notify you of significant changes by email or on our website.`,
  },
  {
    title: 'Service Description',
    intro: `${N} provides device repair services, including:`,
    points: [
      'Screen repair and replacement, battery replacement and charging port repair.',
      'Software troubleshooting and hardware repairs.',
      'Water damage restoration and speaker/microphone repair.',
      'Other device maintenance services.',
    ],
    outro:
      'We service smartphones, tablets, MacBooks, iPads, smartwatches and related devices, at our shop and through doorstep service within the Secunderabad area.',
  },
  {
    title: 'Service Request & Booking',
    points: [
      'Requests can be made through our website, app or phone. Please give accurate device and issue details.',
      'Booking confirmation is subject to technician availability. We aim to service within 24–48 hours of a confirmed booking.',
      'Emergency services may incur additional charges.',
      'Cancel at least 12 hours before the scheduled service; later cancellations may incur a fee.',
    ],
  },
  {
    title: 'Pricing & Payment',
    points: [
      'Prices are quoted after diagnosis and depend on device condition. Quotes are valid for 7 days.',
      'Final pricing may change if additional issues are found during service.',
      'We accept cash, credit/debit cards, digital wallets and online transfers.',
      'A 50% advance payment is required to confirm a booking; payment is due before service completion.',
      'Refunds are not provided for completed services, except in cases of service failure.',
    ],
  },
  {
    title: 'Warranty & Liability',
    points: [
      '30-day warranty on replaced parts and labour.',
      'Covers defects in workmanship and parts failure only.',
      'Excludes physical damage, water damage, drops and normal wear.',
      'We use genuine or quality aftermarket parts, depending on your preference.',
      'We are not liable for data loss, software issues not caused by our service, or third-party app problems.',
    ],
  },
  {
    title: 'Device Responsibility',
    points: [
      'We are not liable for theft, loss or damage while a device is with us, except through our direct negligence.',
      'Devices must be free of infectious materials and hazardous substances.',
      'Please back up and remove sensitive or confidential data before service.',
      'Unclaimed devices may incur storage fees after 30 days and may be disposed of after 90 days, with notice.',
    ],
  },
  {
    title: 'User Conduct',
    intro: 'You agree not to:',
    points: [
      'Provide false or misleading information or make false warranty claims.',
      'Use our services for illegal or fraudulent purposes.',
      'Harass or abuse our staff.',
      'Share account credentials, attempt unauthorised access, or submit malware.',
    ],
    outro: 'Violations may result in termination of service and legal action.',
  },
  {
    title: 'Intellectual Property',
    intro: `All content on our website and app, including logos, designs, text and images, is owned by ${N} and may not be reproduced or used without permission. The ${N} brand, trademarks and service marks are our exclusive property. By sharing photos or reviews with us, you grant us the right to use them for promotional purposes.`,
  },
  {
    title: 'Limitation of Liability',
    intro: `To the maximum extent permitted by law, ${N} is not liable for:`,
    points: [
      'Indirect, incidental or consequential damages.',
      'Loss of profits, revenue, data or business opportunities.',
      'Technical issues, third-party services or delays beyond our control.',
    ],
    outro: 'Our total liability shall not exceed the amount paid for the specific service.',
  },
  {
    title: 'Dispute Resolution',
    intro:
      'Disputes will first be resolved through mutual discussion. If unresolved, they are subject to arbitration or legal proceedings in Secunderabad, Telangana. These terms are governed by Indian law.',
  },
  {
    title: 'Service Availability',
    intro:
      'Services depend on availability and may be suspended due to technical issues, weather or security concerns. Doorstep service depends on location and traffic, and holidays may affect hours. We are not liable for interruptions beyond our control.',
  },
  {
    title: 'Amendments',
    intro:
      'We may modify these terms at any time; changes take effect when posted. For major changes we will give 30 days’ notice by email. If you do not accept the new terms, please stop using our services.',
  },
];

export default function TermsConditions() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      summary={`The terms that apply when you book a repair or use ${N}'s website and services.`}
      updated="August 2026 · Effective January 1, 2026"
      sections={sections}
      other={{ to: '/privacypolicy', label: 'Privacy Policy' }}
    />
  );
}
