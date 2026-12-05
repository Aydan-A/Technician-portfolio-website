import { useState } from "react";
import Button from "../ui/Button.jsx";

/* The pieces every request form is built from — the repair form and the
 * Panel Mods / Installations forms differ in which fields they ask, not in
 * how a field, a choice, the subject or the hand-off behaves. */

export const CONTACT_EMAIL = "vaqif.aliyev.96@gmail.com";

/* One field. Optional fields say so in the label — marking the optional few
 * reads faster than starring the required many. */
export function Field({ children, hint, label, optional = false }) {
  return (
    <label className="contact-field">
      <span className="contact-field-label">
        {label}
        {optional ? (
          <span className="contact-field-optional">optional</span>
        ) : null}
      </span>
      {children}
      {hint ? <span className="contact-field-hint">{hint}</span> : null}
    </label>
  );
}

// Radio pills — native inputs, so arrow-key navigation and screen-reader
// grouping come for free; the visual state is driven by `is-active`.
// `required` lets the browser refuse a submit with nothing picked.
export function ChoiceGroup({
  label,
  name,
  onChange,
  options,
  required = false,
  value,
}) {
  return (
    <fieldset className="contact-field">
      <legend className="contact-field-label">{label}</legend>
      <div className="plan-options">
        {options.map((option) => {
          const isActive = option.id === value;
          return (
            <label
              className={`plan-option ${isActive ? "is-active" : ""}`}
              key={option.id}
            >
              <input
                checked={isActive}
                className="sr-only"
                name={name}
                onChange={() => onChange(option.id)}
                required={required}
                type="radio"
                value={option.id}
              />
              <span aria-hidden="true" className="plan-option-dot" />
              {option.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/* Text-field state for a form: `fields` plus an `update(key)` change handler. */
export function useFields(initial) {
  const [fields, setFields] = useState(initial);

  function update(key) {
    return (event) =>
      setFields((prev) => ({ ...prev, [key]: event.target.value }));
  }

  return { fields, update };
}

export function NameEmailRow({ fields, update }) {
  return (
    <div className="field-row field-row-even">
      <Field label="Name">
        <input
          autoComplete="name"
          className="contact-input"
          name="name"
          onChange={update("name")}
          required
          type="text"
          value={fields.name}
        />
      </Field>

      <Field label="Email">
        <input
          autoComplete="email"
          className="contact-input"
          name="email"
          onChange={update("email")}
          placeholder="you@domain.com"
          required
          type="email"
          value={fields.email}
        />
      </Field>
    </div>
  );
}

export function AddressField({ onChange, optional = false, value }) {
  return (
    <Field
      hint={optional ? undefined : "Confirms you are inside the travel radius."}
      label="Service address"
      optional={optional}
    >
      <input
        autoComplete="street-address"
        className="contact-input"
        name="address"
        onChange={onChange}
        placeholder="Street, city, postal code"
        required={!optional}
        type="text"
        value={value}
      />
    </Field>
  );
}

/* The subject follows the form's suggestion until the visitor types their own;
 * emptying the field hands control back to the suggestion. */
export function useSubject(suggested) {
  const [custom, setCustom] = useState("");
  const value = custom.trim() ? custom : suggested;

  return {
    value,
    onChange: (event) => setCustom(event.target.value),
  };
}

export function SubjectField({ subject }) {
  return (
    <Field label="Subject">
      <input
        className="contact-input"
        name="subject"
        onChange={subject.onChange}
        type="text"
        value={subject.value}
      />
    </Field>
  );
}

/* Sending is a hand-off, not a POST: the request is composed into a mailto:
 * (and a Gmail compose link), and the panel stays on screen because a mailto:
 * alone is silent when no mail app is registered — most Gmail-in-a-browser
 * visitors. Native constraint validation runs first, so a request with a
 * required field missing never reaches the mail app. */
export function useMailHandoff() {
  const [handoff, setHandoff] = useState(null);
  const [copied, setCopied] = useState(false);

  // `compose` runs only once the form is valid and returns the message parts.
  function submitWith(compose) {
    return (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const { subject, message, details, name, email } = compose();
      const lines = details.filter(Boolean).join("\n");
      const body = `Hi Vagif,\n\n${message ? `${message}\n\n` : ""}${lines}${lines ? "\n\n" : ""}— ${name}\n${email}`;
      const encodedSubject = encodeURIComponent(subject);
      const encodedBody = encodeURIComponent(body);
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;

      setCopied(false);
      setHandoff({
        mailto,
        // Web compose, for anyone whose mail lives in a browser tab.
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodedSubject}&body=${encodedBody}`,
        text: `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${body}`,
      });

      // Try the visitor's mail app first; the panel covers the case where
      // nothing is registered to handle it.
      window.location.href = mailto;
    };
  }

  async function copyMessage() {
    if (!handoff) return;
    try {
      await navigator.clipboard.writeText(handoff.text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return { handoff, copied, copyMessage, submitWith };
}

// Listed in the message so the technician knows what to expect attached.
export function attachmentLine(items) {
  return items.length
    ? `Files to attach (${items.length}): ${items.map((item) => item.name).join(", ")}`
    : null;
}

/* Submit row plus the hand-off panel that appears after sending. */
export function RequestFooter({ attachmentCount = 0, mail }) {
  const { handoff, copied, copyMessage } = mail;

  return (
    <>
      <div className="form-submit">
        <p className="form-submit-note">
          Sends to{" "}
          <a className="contact-email-link" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>{" "}
          — this opens your mail app with everything filled in, and nothing
          leaves your browser until you press send there. Reply within 48
          hours.
        </p>
        <Button className="w-full sm:w-auto sm:min-w-[220px]" type="submit">
          Send request →
        </Button>
      </div>

      {handoff ? (
        <div aria-live="polite" className="contact-handoff" role="status">
          <p className="contact-handoff-title">
            Your mail app should be opening, addressed to {CONTACT_EMAIL}.
          </p>
          <p className="contact-handoff-text">
            If nothing happened, your browser has no mail app registered — use
            one of these instead:
          </p>
          <div className="contact-handoff-actions">
            <a
              className="contact-handoff-action"
              href={handoff.gmail}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open in Gmail
            </a>
            <a className="contact-handoff-action" href={handoff.mailto}>
              Try mail app again
            </a>
            <button
              className="contact-handoff-action"
              onClick={copyMessage}
              type="button"
            >
              {copied ? "Message copied ✓" : "Copy the message"}
            </button>
          </div>
          {attachmentCount > 0 ? (
            <p className="contact-handoff-text">
              Attachments are not carried across automatically — attach the{" "}
              {attachmentCount === 1 ? "file" : `${attachmentCount} files`} in
              your mail app before sending.
            </p>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
