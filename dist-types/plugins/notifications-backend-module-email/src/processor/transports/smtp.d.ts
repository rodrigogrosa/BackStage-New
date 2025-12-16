import { Config } from '@backstage/config';
export declare const createSmtpTransport: (config: Config) => import("nodemailer").Transporter<import("nodemailer/lib/smtp-transport").SentMessageInfo, import("nodemailer/lib/smtp-transport").Options>;
