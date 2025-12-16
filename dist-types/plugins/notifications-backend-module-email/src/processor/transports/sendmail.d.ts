import { Config } from '@backstage/config';
export declare const createSendmailTransport: (config: Config) => import("nodemailer").Transporter<import("nodemailer/lib/sendmail-transport").SentMessageInfo, import("nodemailer/lib/sendmail-transport").Options>;
