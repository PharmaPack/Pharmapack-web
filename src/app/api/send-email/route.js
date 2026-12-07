import nodemailer from "nodemailer";
import { contactData } from "@/data/contact-data";

// Every field is required. The limits match the maxLength attributes in
// ContactForm and stop oversized payloads from reaching the mail server.
const MAX_LENGTHS = {
  firstName: 100,
  lastName: 100,
  email: 254,
  phone: 30,
  inquiryType: 50,
  message: 5000,
};

// One address only: commas, semicolons and angle brackets would let a sender
// sneak several addresses into the reply-to header.
const EMAIL_PATTERN = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;

// User input is inserted into the email HTML, so it must be escaped.
const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

const json = (body, status) => Response.json(body, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, message: "Invalid request." }, 400);
  }

  // Honeypot: people never see the "website" field, so only bots fill it in.
  // Report success so they have no reason to retry.
  if (body?.website) {
    return json({ success: true, message: "Email sent successfully!" }, 200);
  }

  const fields = Object.fromEntries(
    Object.keys(MAX_LENGTHS).map((key) => [
      key,
      String(body?.[key] ?? "").trim(),
    ]),
  );

  if (Object.values(fields).some((value) => !value)) {
    return json({ success: false, message: "All fields are required." }, 400);
  }
  if (
    Object.entries(MAX_LENGTHS).some(([key, max]) => fields[key].length > max)
  ) {
    return json(
      { success: false, message: "One of the fields is too long." },
      400,
    );
  }
  if (!EMAIL_PATTERN.test(fields.email)) {
    return json(
      { success: false, message: "Please enter a valid email address." },
      400,
    );
  }
  if (!contactData.inquiryTypes.includes(fields.inquiryType)) {
    return json(
      { success: false, message: "Please choose a valid inquiry type." },
      400,
    );
  }

  // Checked after validation so bad input still gets a 400 on an
  // unconfigured server.
  const { GMAIL_USERNAME, GMAIL_PASSWORD, TO_EMAIL } = process.env;
  if (!GMAIL_USERNAME || !GMAIL_PASSWORD || !TO_EMAIL) {
    console.error(
      "send-email: missing GMAIL_USERNAME, GMAIL_PASSWORD or TO_EMAIL",
    );
    return json(
      { success: false, message: "The contact form is not configured yet." },
      500,
    );
  }

  const { firstName, lastName, email, phone, message, inquiryType } = fields;
  const safe = Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, escapeHtml(value)]),
  );

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      // GMAIL_PASSWORD is a Gmail App Password, not the account password.
      auth: { user: GMAIL_USERNAME, pass: GMAIL_PASSWORD },
    });

    await transporter.sendMail({
      from: GMAIL_USERNAME,
      to: TO_EMAIL,
      replyTo: email,
      subject: `New Contact Form Submission: ${inquiryType} from ${firstName} ${lastName}`,
      text: `Inquiry Type: ${inquiryType}
Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}

Message:
${message}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Inquiry Type:</strong> ${safe.inquiryType}</p>
        <p><strong>Name:</strong> ${safe.firstName} ${safe.lastName}</p>
        <p><strong>Email:</strong> <a href="mailto:${safe.email}">${safe.email}</a></p>
        <p><strong>Phone:</strong> <a href="tel:${safe.phone}">${safe.phone}</a></p>
        <p><strong>Message:</strong></p>
        <p>${safe.message.replace(/\n/g, "<br>")}</p>
      `,
    });

    return json({ success: true, message: "Email sent successfully!" }, 200);
  } catch (error) {
    console.error("send-email: failed to send", error);
    return json(
      {
        success: false,
        message: "Failed to send email. Please try again later.",
      },
      500,
    );
  }
}
