"use client";

import React, { useState } from "react";
import Image from "next/image";
import { company, contactServiceOptions } from "@/assets/siteData";
import { motion } from "motion/react";

const ContactSection = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: company.web3formsKey,
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
          subject: `New Contact Form Submission from ${form.firstName} ${form.lastName}`,
          from_name: `${form.firstName} ${form.lastName}`,
          replyto: form.email,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setForm({ firstName: "", lastName: "", email: "", phone: "", service: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="relative overflow-hidden bg-[var(--bg-inverse)]">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative aspect-[21/9] min-h-[200px] w-full"
        >
          <Image src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" alt="FixNCode Innovations workspace" fill className="object-cover opacity-50" sizes="100vw" />
          <div className="absolute inset-0 bg-[var(--bg-inverse)]/60" />
        </motion.div>
      </section>

      <section id="contact" className="section-padding overflow-hidden">
        <div className="container-main">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="eyebrow">Get in touch</p>
              <h2 className="section-heading">Contact us</h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                Ready to start your next project? We&apos;d love to hear from you. Expect a response within one business day.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  { label: "Phone", value: company.phone, href: `tel:${company.phone}` },
                  { label: "Email", value: company.email, href: `mailto:${company.email}` },
                  { label: "Location", value: company.location },
                  { label: "Business hours", value: `${company.hours.weekdays}, ${company.hours.weekends}` },
                ].map((item, index) => (
                  <motion.div 
                    key={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  >
                    <p className="input-label">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-[#4f75fe] hover:underline">{item.value}</a>
                    ) : (
                      <p className="text-[var(--text-secondary)]">{item.value}</p>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex gap-3">
                {[
                  { href: company.social.linkedin, label: "LinkedIn" },
                  { href: company.social.instagram, label: "Instagram" },
                  { href: company.social.twitter, label: "Twitter" },
                  { href: company.social.facebook, label: "Facebook" },
                ].map((s, index) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                    whileHover={{ y: -3 }}
                    className="rounded-lg border border-[var(--border-secondary)] px-3 py-2 text-sm hover:border-[#4f75fe] hover:text-[#4f75fe] transition-colors"
                  >
                    {s.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onSubmit={handleSubmit}
              className="card space-y-4 p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="input-label">First name</label>
                  <input id="firstName" name="firstName" value={form.firstName} onChange={handleChange} required placeholder="Your first name" className="input-field" />
                </div>
                <div>
                  <label htmlFor="lastName" className="input-label">Last name</label>
                  <input id="lastName" name="lastName" value={form.lastName} onChange={handleChange} required placeholder="Your last name" className="input-field" />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="input-label">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your.email@example.com" className="input-field" />
              </div>
              <div>
                <label htmlFor="phone" className="input-label">Phone</label>
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+265-XXX-XXX-XXX" className="input-field" />
              </div>
              <div>
                <label htmlFor="service" className="input-label">Service interested in</label>
                <select id="service" name="service" value={form.service} onChange={handleChange} className="input-field">
                  <option value="">Select a service</option>
                  {contactServiceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="input-label">Message</label>
                <textarea id="message" name="message" value={form.message} onChange={handleChange} required rows={4} placeholder="Tell us about your project..." className="input-field resize-y" />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
                <a href={company.social.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline flex-1 text-center">
                  WhatsApp
                </a>
              </div>
              {status === "success" && <p className="text-sm text-green-600">Message sent successfully! We&apos;ll get back to you shortly.</p>}
              {status === "error" && <p className="text-sm text-red-600">Failed to send message. Please try again.</p>}
            </motion.form>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;
