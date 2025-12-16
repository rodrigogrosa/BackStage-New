import { Config } from '@backstage/config';
import { AwsCredentialsManager } from '@backstage/integration-aws-node';
export declare const createSesTransport: (config: Config, credentialsManager: AwsCredentialsManager) => Promise<import("nodemailer").Transporter<import("nodemailer/lib/ses-transport").SentMessageInfo, import("nodemailer/lib/ses-transport").Options>>;
