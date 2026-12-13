import { Body, Container, Head, Heading, Html, Link, Preview, Text } from '@react-email/components';
import type { TemplateEntry } from './registry';

type Props = { kind?: string; name?: string; email?: string; phone?: string; company?: string; jobTitle?: string; message?: string };

function GtmEngineerNotification({ kind = 'company', name = '', email = '', phone = '', company = '', jobTitle = '', message = '' }: Props) {
  const label = kind === 'consultant' ? 'vill bli GTM Engineer-konsult' : 'vill hyra en GTM Engineer';
  return <Html lang="sv"><Head /><Preview>{`${name} ${label}`}</Preview>
    <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif', color: '#002040' }}>
      <Container style={{ padding: '32px 24px', maxWidth: '560px' }}>
        <Heading style={{ fontFamily: 'Georgia, serif', fontWeight: 400 }}>Mindwile · GTM Engineers</Heading>
        <Text>{name} {label}.</Text>
        <Text>E-post: {email}{phone ? ` · Telefon: ${phone}` : ''}</Text>
        {company ? <Text>Bolag: {company}</Text> : null}
        {jobTitle ? <Text>Roll: {jobTitle}</Text> : null}
        <Text style={{ whiteSpace: 'pre-wrap' }}>{message}</Text>
        <Link href="https://mindwile.com/admin/formular">Öppna formulärsvaren</Link>
      </Container>
    </Body>
  </Html>;
}

export const template = {
  component: GtmEngineerNotification,
  subject: (d: Record<string, unknown>) => d['kind'] === 'consultant' ? 'Mindwile — ny konsult vill bli GTM Engineer' : 'Mindwile — bolag vill hyra GTM Engineer',
  displayName: 'GTM Engineers — förfrågan till Niklas',
  to: 'niklas@mindwile.com',
  previewData: { kind: 'company', name: 'Anna Andersson', email: 'anna@example.com', company: 'Exempel AB', message: 'Vi behöver hjälp med Clay.' },
} satisfies TemplateEntry;
