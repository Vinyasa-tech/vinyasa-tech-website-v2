import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const smtpPort = Number(process.env.SMTP_PORT || 465);

if (!smtpUser || !smtpPass) {
  console.warn(
    "SMTP credentials are missing. Email sending is disabled."
  );
}

export const mailer = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpPort === 465,
  auth:
    smtpUser && smtpPass
      ? {
          user: smtpUser,
          pass: smtpPass,
        }
      : undefined,
});

export const emailFrom =
  process.env.SMTP_FROM?.trim() ||
  (smtpUser ? `Vinyasa Tech <${smtpUser}>` : undefined);

export const verifyMailer = async (): Promise<void> => {
  if (!smtpUser || !smtpPass) {
    throw new Error(
      "SMTP_USER or SMTP_PASS is missing from the backend environment."
    );
  }

  await mailer.verify();

  console.log("SMTP connection verified successfully.");
};

