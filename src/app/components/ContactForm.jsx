"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  Copy,
  Check,
  MapPin,
  Clock,
  Navigation,
} from "lucide-react";
import { contactData } from "@/data/contact-data";
import { fadeUp, revealOnScroll } from "@/lib/motion";
import SectionHeading from "./SectionHeading";
import PrimaryButton from "./PrimaryButton";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
  inquiryType: contactData.inquiryTypes[0],
  website: "",
};

const inputClass =
  "w-full px-4 py-2.5 text-base font-light bg-white border border-brand-gray/20 rounded-lg focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/30 transition-all duration-300 placeholder:text-gray-500";

const cardClass =
  "rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm";

function Field({ id, label, icon: Icon, children }) {
  return (
    <div className="group flex flex-col">
      <label htmlFor={id} className="flex items-center gap-3 mb-2">
        {Icon && (
          <Icon className="w-5 h-5 text-brand-gray group-hover:text-brand-red transition-colors duration-300" />
        )}
        <span className="text-sm font-medium text-brand-gray tracking-wider uppercase">
          {label}
        </span>
      </label>
      {children}
    </div>
  );
}

function CopyButton({ label, copied, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={copied ? "Copied" : label}
      className="p-1 rounded-lg text-brand-gray hover:text-brand-red transition-colors duration-300"
    >
      {copied ? (
        <Check className="w-4 h-4 text-green-600" />
      ) : (
        <Copy className="w-4 h-4" />
      )}
    </button>
  );
}

export default function ContactForm() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState(null); // null or { type: "success" | "error", message }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(null); // "email", "phone", "address" or null

  const { email, phone } = contactData.contactInfo;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setStatus({
          type: "success",
          message: "Your message has been sent successfully!",
        });
        setFormData(EMPTY_FORM);
      } else {
        setStatus({
          type: "error",
          message:
            data.message || "Failed to send your message. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Failed to send your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section id="contact" className="pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            label="Contact"
            title="Get in"
            highlight="Touch"
            subtitle="Tell us about your product idea, target market or volumes, and our team will get back to you."
          />

          <motion.div
            {...revealOnScroll}
            variants={fadeUp}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          >
            {/* Top-aligned so the card keeps its own height next to the taller form. */}
            <div className={`${cardClass} flex flex-col gap-6 self-start`}>
              <div>
                <h2 className="text-2xl font-medium text-brand-black mb-4">
                  Got a Question?
                </h2>
                <p className="text-base font-light text-brand-gray leading-relaxed">
                  Ask us about our products, private label options, minimum
                  order quantities or a new formulation. Send a message and our
                  team will get back to you.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-brand-black mb-3">
                  Reach Out Today:
                </h3>
                <ul className="space-y-2 text-base font-light text-brand-gray">
                  <li className="flex items-center gap-x-2">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0"
                    />
                    Fill out the contact form
                  </li>
                  <li className="flex flex-wrap items-center gap-x-2">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0"
                    />
                    <span>Email us at</span>
                    <a
                      href={`mailto:${email}`}
                      className="font-semibold text-brand-black hover:text-brand-red transition-colors duration-300 break-all"
                    >
                      {email}
                    </a>
                    <CopyButton
                      label="Copy email address"
                      copied={copied === "email"}
                      onClick={() => handleCopy(email, "email")}
                    />
                  </li>
                  <li className="flex flex-wrap items-center gap-x-2">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0"
                    />
                    <span>Or call us at</span>
                    <a
                      href={`tel:${phone}`}
                      className="font-semibold text-brand-black hover:text-brand-red transition-colors duration-300"
                    >
                      {phone}
                    </a>
                    <CopyButton
                      label="Copy phone number"
                      copied={copied === "phone"}
                      onClick={() => handleCopy(phone, "phone")}
                    />
                  </li>
                </ul>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Field id="firstName" label="First Name">
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    className={inputClass}
                    placeholder="John"
                  />
                </Field>
                <Field id="lastName" label="Last Name">
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    className={inputClass}
                    placeholder="Doe"
                  />
                </Field>
              </div>
              <Field id="email" label="Email Address" icon={Mail}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={254}
                  className={inputClass}
                  placeholder="your.email@company.com"
                />
              </Field>
              <Field id="phone" label="Phone Number" icon={Phone}>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  maxLength={30}
                  className={inputClass}
                  placeholder="+20 100 000 0000"
                />
              </Field>
              <Field id="inquiryType" label="Inquiry Type">
                <select
                  id="inquiryType"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  {contactData.inquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="message" label="Message" icon={MessageSquare}>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={5000}
                  className={`${inputClass} resize-none h-[150px]`}
                  placeholder="Tell us about your project or inquiry..."
                />
              </Field>
              {/* Honeypot: hidden from people, so only bots fill it in. The API
                  silently drops any submission where it is not empty. */}
              <input
                name="website"
                type="text"
                value={formData.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="pt-4">
                <PrimaryButton
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </PrimaryButton>
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-4 text-center text-sm ${
                    status?.type === "success"
                      ? "text-green-700"
                      : "text-brand-red"
                  }`}
                >
                  {status?.message}
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <section id="address" className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Address"
            title="Visit Our"
            highlight="Office"
            subtitle="Stop by our headquarters for an in-person meeting or consultation."
          />
          <motion.div
            {...revealOnScroll}
            variants={fadeUp}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className={cardClass}>
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-brand-red" />
                <h3 className="text-lg font-medium text-brand-black">
                  Address
                </h3>
              </div>
              <address className="not-italic text-brand-gray font-light leading-relaxed">
                {contactData.address.formatted.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <div className={cardClass}>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-brand-red" />
                <h3 className="text-lg font-medium text-brand-black">
                  Office Hours
                </h3>
              </div>
              <div className="text-brand-gray font-light space-y-1">
                {contactData.officeHours.map((entry) => (
                  <p key={entry.day}>
                    {entry.day}: {entry.hours}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="location-map" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Location"
            title="Find Us on the"
            highlight="Map"
            subtitle="Located in the First Industrial Zone, 6th of October City, with easy access from Cairo and Giza."
          />
          <motion.div {...revealOnScroll} variants={fadeUp}>
            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <iframe
                src={contactData.map.embedUrl}
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
                title="Pharmapack location map"
              />
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={contactData.map.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-red text-white rounded-lg hover:bg-brand-red-dark transition-colors duration-300 font-medium"
              >
                <Navigation className="w-5 h-5 mr-2" />
                Get Directions
              </a>
              <button
                type="button"
                onClick={() =>
                  handleCopy(contactData.address.fullAddress, "address")
                }
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-brand-black border border-brand-gray/20 rounded-lg hover:border-brand-red hover:text-brand-red transition-colors duration-300 font-medium"
              >
                {copied === "address" ? (
                  <Check className="w-5 h-5 mr-2 text-green-600" />
                ) : (
                  <Copy className="w-5 h-5 mr-2" />
                )}
                {copied === "address" ? "Address Copied" : "Copy Address"}
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
