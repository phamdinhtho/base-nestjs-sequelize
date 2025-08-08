export class MailService {
  send(to: string, subject: string, body: string) {
    console.log(`Sending email to ${to} with subject '${subject}'`);
  }
}
