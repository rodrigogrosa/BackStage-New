import { Config } from '@backstage/config';
export declare const createAzureTransport: (config: Config) => Promise<import("nodemailer").Transporter<import("nodemailer/lib/smtp-transport").SentMessageInfo, import("nodemailer/lib/smtp-transport").Options>>;
