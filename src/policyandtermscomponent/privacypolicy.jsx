import LegalPage from './LegalPage';
import { BRAND } from '../config';

const sections = [
  {
    title: 'Information We Collect',
    intro: 'We collect the information needed to deliver our services, including:',
    points: [
      'Personal details: name, email, phone number and address.',
      'Device details: make, model, serial number and IMEI.',
      'Service request details: issue description and service type.',
      'Payment information, processed securely through trusted payment gateways.',
      'Location data, to provide doorstep service.',
      'Communication records: emails, chats and phone calls.',
    ],
  },
  {
    title: 'How We Use Your Information',
    points: [
      'Provide and improve our repair services.',
      'Process service requests and payments.',
      'Send service updates and notifications, including status emails for your repair.',
      'Contact you about your device and maintain service and warranty records.',
      'Comply with legal obligations and prevent fraudulent activity.',
      'Improve customer experience through analytics.',
      'Send promotional offers, only with your consent.',
      'Resolve disputes and handle complaints.',
    ],
  },
  {
    title: 'Data Security',
    points: [
      'Data is encrypted in transit using SSL/TLS.',
      'Our databases are secured with access restrictions.',
      'Payment information is never stored on our servers.',
      'We conduct regular security reviews.',
    ],
    outro:
      'No method of transmission over the internet is 100% secure. Please notify us of any suspicious activity.',
  },
  {
    title: 'Third-Party Sharing',
    intro: 'We do not sell, trade or rent your personal information.',
    points: [
      'We may share information with service providers who help us operate (logistics partners, payment processors), under strict confidentiality agreements.',
      'We may disclose information if required by law or to protect our rights and safety.',
    ],
  },
  {
    title: 'Cookies & Tracking',
    points: [
      'Cookies help us remember your preferences and improve how the site works.',
      'We use Google Analytics to understand site traffic and improve our services.',
      'You can control cookies in your browser; some features may not work if they are disabled.',
      'We respect Do-Not-Track signals from your browser.',
    ],
  },
  {
    title: 'Your Rights',
    intro: 'You have the right to:',
    points: [
      'Access your personal information and request correction of inaccurate data.',
      'Request deletion of your information, subject to legal obligations.',
      'Opt out of promotional communications.',
      'Data portability, and to withdraw consent for data processing.',
    ],
    outro: `To exercise these rights, email ${BRAND.email} with "Data Rights Request" in the subject line.`,
  },
  {
    title: "Children's Privacy",
    intro:
      'Our services are not intended for individuals under 18. We do not knowingly collect information from children, and if we discover we have, we delete it immediately. Parents or guardians who believe their child has shared information with us should contact us.',
  },
  {
    title: 'Policy Updates',
    intro:
      'We may update this policy to reflect changes in our practices. Updates are posted on this page with a revised date, and significant changes are communicated by email or a notice on our website. Continued use of our services after an update means you accept the revised policy.',
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      summary={`How ${BRAND.name} collects, uses and protects your information when you book a repair, track an order or contact us.`}
      updated="August 2026 · Effective January 1, 2026"
      sections={sections}
      other={{ to: '/termsconditions', label: 'Terms & Conditions' }}
    />
  );
}
