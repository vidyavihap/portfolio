import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ContactDto } from './dto/contact.dto';
import { ContactService } from './contact.service';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async send(@Body() contact: ContactDto): Promise<{ message: string }> {
    if (contact.website?.trim()) {
      return { message: 'Your message has been sent.' };
    }

    await this.contactService.send(contact);
    return { message: 'Your message has been sent.' };
  }
}