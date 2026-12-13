import * as React from 'react'
import { render } from '@react-email/render'
import { TEMPLATES } from './registry'

// Server-only: reads RESEND_API_KEY. Never import from client components.
//
// Environment:
//   RESEND_API_KEY  API key from resend.com (added by the Resend integration in Vercel)
//   EMAIL_FROM      optional sender, e.g. "Mindwile <noreply@mindwile.com>". The domain
//                   must be verified in Resend.

const DEFAULT_FROM = 'Mindwile <noreply@mindwile.com>'
const RESEND_URL = 'https://api.resend.com/emails'

export type SendTemplateEmailResult =
  | { sent: true }
  | { sent: false; reason: 'recipient_suppressed' }

export interface SendTemplateEmailOptions {
  templateData?: Record<string, any>
  /** Dedupes retries of the same logical send; defaults to a random UUID (no dedupe). */
  idempotencyKey?: string
  replyTo?: string
}

export class EmailSendError extends Error {
  constructor(message: string, readonly status: number, readonly code?: string) {
    super(message)
    this.name = 'EmailSendError'
  }
}

/**
 * Renders a registered template and sends it through Resend. Any failure
 * throws an EmailSendError; callers that must not fail on email (form
 * submissions) catch it.
 */
export async function sendTemplateEmail(
  templateName: string,
  to: string,
  options: SendTemplateEmailOptions = {}
): Promise<SendTemplateEmailResult> {
  const apiKey = process.env['RESEND_API_KEY']
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured')
  }

  const template = TEMPLATES[templateName]
  if (!template) {
    throw new Error(
      `Template '${templateName}' not found. Available: ${Object.keys(TEMPLATES).join(', ')}`
    )
  }

  // Template-level `to` takes precedence — notification templates always
  // send to their fixed address.
  const recipient = template.to || to
  if (!recipient) {
    throw new Error('Recipient is required (the template defines no fixed recipient)')
  }

  const templateData = options.templateData ?? {}
  const element = React.createElement(template.component, templateData)
  const html = await render(element)
  const text = await render(element, { plainText: true })
  const subject =
    typeof template.subject === 'function'
      ? template.subject(templateData)
      : template.subject

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': options.idempotencyKey || crypto.randomUUID(),
    },
    body: JSON.stringify({
      from: process.env['EMAIL_FROM'] || DEFAULT_FROM,
      to: [recipient],
      subject,
      html,
      text,
      ...(options.replyTo ? { reply_to: options.replyTo } : {}),
      tags: [{ name: 'template', value: templateName }],
    }),
  })

  if (!response.ok) {
    let code: string | undefined
    let message = `Resend responded with ${response.status}`
    try {
      const body = (await response.json()) as { name?: string; message?: string }
      code = body.name
      if (body.message) message = `${message}: ${body.message}`
    } catch {
      // Body was not JSON; keep the status-only message.
    }
    throw new EmailSendError(message, response.status, code)
  }

  return { sent: true }
}
