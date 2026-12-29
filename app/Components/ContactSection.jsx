"use client";

import Office from "./Office";
import Photo from "./Photo";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { company, contactServiceOptions, serviceInquiries } from "@/assets/siteData";

function validateInquiry(form) {
  const message = form.elements.namedItem("message");
  message.setCustomValidity(message.value.trim() ? "" : "Please enter a message.");
  return form.reportValidity();
}

function openWhatsApp(event) {
  const form = event.currentTarget.form;
  if (!validateInquiry(form)) return;

  const { name, email, phone, service, message } = Object.fromEntries(new FormData(form));
  const selected = contactServiceOptions.find(option => option.value === service);
  const details = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    phone.trim() && `Phone: ${phone.trim()}`,
    selected && `Service: ${selected.label}`,
  ].filter(Boolean);
  const link = new URL(company.social.whatsapp);
  link.searchParams.set("text", `${message.trim()}\n\n${details.join("\n")}`);
  window.open(link.href, "_blank", "noopener,noreferrer");
}

function InquiryFields({ initialService = "" }) {
  const [service, setService] = useState(initialService);
  const [drafts, setDrafts] = useState({});
  const message = drafts[service] ?? serviceInquiries[service] ?? "";

  return (
    <>
      <div className="fields">
        <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Service (optional)
          <select name="service" value={service} onChange={event => setService(event.target.value)}>
            <option value="">Choose a service</option>
            {contactServiceOptions.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
      </div>
      <label>What do you need?
        <textarea
          name="message"
          rows={5}
          required
          value={message}
          onChange={event => setDrafts({ ...drafts, [service]: event.target.value })}
        />
      </label>
    </>
  );
}

function QuoteService() {
  const requested = useSearchParams().get("service");
  const service = contactServiceOptions.find(option => option.value === requested);
  return <InquiryFields key={service?.value} initialService={service?.value} />;
}

export default function ContactSection() {
  const formRef = useRef(null);
  useEffect(() => {
    const form = formRef.current;
    const phone = window.matchMedia("(max-width: 850px)");
    function keepFieldsClear() {
      const rect = form.getBoundingClientRect();
      form.toggleAttribute("data-clear-corners", phone.matches &&
        rect.top < window.innerHeight && rect.bottom > window.innerHeight - 100);
    }
    keepFieldsClear();
    window.addEventListener("scroll", keepFieldsClear, { passive: true });
    window.addEventListener("resize", keepFieldsClear);
    const observer = new ResizeObserver(keepFieldsClear);
    observer.observe(form);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", keepFieldsClear);
      window.removeEventListener("resize", keepFieldsClear);
    };
  }, []);
  const [status, setStatus] = useState(null);
  const [resetCount, setResetCount] = useState(0);
  const sending = status === "sending";

  function handleInput(event) {
    event.currentTarget.elements.namedItem("message").setCustomValidity("");
    if (!sending) setStatus(null);
  }

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (sending || !validateInquiry(form)) return;
    const values = Object.fromEntries(new FormData(form));
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          access_key: company.web3formsKey,
          subject: `Website inquiry from ${values.name}`,
          from_name: values.name,
          replyto: values.email,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setStatus("error");
        return;
      }
      form.reset();
      setResetCount(count => count + 1);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-layout">
        <header className="contact-intro">
          <div className="label">Contact</div>
          <h1>Talk to <em>us.</em></h1>
          <p>For repairs or calibration, tell us the instrument model and what you’ve noticed. You can also ask about software, IT support or design.</p>
          <Photo id="cases" />
          <div className="contact-list">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a>
            <Office />
            <p>{company.hours.weekdays}</p>
            <a href={company.social.whatsapp}>Message us on WhatsApp ↗</a>
          </div>
        </header>
        <form ref={formRef} onSubmit={submit} onChange={handleInput}>
          <fieldset disabled={sending} aria-label="Inquiry details">
            <legend className="label">Your inquiry</legend>
            <div className="fields">
              <label>Name<input name="name" autoComplete="name" pattern=".*\S.*" required /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            </div>
            <Suspense fallback={<InquiryFields />}>
              <QuoteService key={resetCount} />
            </Suspense>
            <div className="inquiry-actions">
              <button className="button" type="submit">
                {sending ? "Sending…" : "Send inquiry ↗"}
              </button>
              <button className="button via-whatsapp" type="button" onClick={openWhatsApp}>
                Send via WhatsApp
              </button>
            </div>
          </fieldset>
          <div role="status">
            {status === "success" && "Your inquiry was sent."}
            {status === "error" && "Your inquiry couldn’t be sent. Try again or email us directly."}
          </div>
        </form>
      </div>
    </section>
  );
}
