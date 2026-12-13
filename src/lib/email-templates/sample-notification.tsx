import { Body, Container, Head, Heading, Html, Link, Preview, Text } from '@react-email/components';
import type { TemplateEntry } from './registry';

function SampleNotification({ name = '', email = '', company = '' }: { name?: string; email?: string; company?: string }) {
  return <Html lang="sv"><Head /><Preview>Ny förfrågan om tio företagsexempel</Preview>
    <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#002040' }}>
      <Container style={{ padding: '32px 24px', maxWidth: '560px' }}>
        <Heading style={{ fontFamily: 'Georgia, serif', fontWeight: 400 }}>Mindwile · Ny sample-förfrågan</Heading>
        <Text>{name} på {company} har anmält intresse för 10 exempel på bolag med intents och signaler.</Text>
        <Text>E-post: {email}</Text>
        <Text>Anmälan finns sparad under Formulärsvar.</Text>
        <Link href="https://mindwile.com/admin/formular">Öppna formulärsvaren</Link>
      </Container>
    </Body>
  </Html>;
}

export const template = {
  component: SampleNotification,
  subject: 'Mindwile — ny förfrågan om 10 företagsexempel',
  displayName: 'Sample — anmälan till Niklas',
  to: 'niklas@mindwile.com',
  previewData: { name: 'Anna Andersson', email: 'anna@example.com', company: 'Exempel AB' },
} satisfies TemplateEntry;