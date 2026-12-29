import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';
import { ContactDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  constructor(private readonly config: ConfigService) {}

  async send(contact: ContactDto): Promise<void> {
    const apiKey = this.config.get<string>('RESEND_API_KEY');
    const sender = this.config.get<string>('CONTACT_FROM_EMAIL');
    const recipient = this.config.get<string>('CONTACT_TO_EMAIL');

    if (!apiKey || !sender || !recipient) {
      throw new ServiceUnavailableException('Contact service is not configured.');
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: contact.email,
      subject: `Portfolio contact: ${contact.subject}`,
      text: `Name: ${contact.name}\nEmail: ${contact.email}\n\n${contact.message}`
    });

    if (error) {
      throw new ServiceUnavailableException('Unable to deliver the message right now.');
    }
  }
}