import { useState } from "react";
import type { FormEvent } from "react";
import { site } from "../../data/site";
import Button from "../ui/Button";
import FormField from "../ui/FormField";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "sending" | "success" | "error";

const initialValues: FormValues = { name: "", email: "", message: "" };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 1️⃣ Validation is a pure function outside the component
//    Why? It does not depend on React, so it is easy to read, reuse and unit test
const validate = ({ name, email, message }: FormValues): FormErrors => {
  const errors: FormErrors = {};

  if (!name.trim()) errors.name = "Please enter your name.";

  if (!email.trim()) errors.email = "Please enter your email.";
  else if (!emailPattern.test(email.trim()))
    errors.email = "Please enter a valid email address.";

  if (!message.trim()) errors.message = "Please write a message.";

  return errors;
};

const ContactForm = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  // 2️⃣ Update one field and clear only that field's error
  //    Why? The error disappears as soon as the user starts fixing it, instead of staying until the next submit
  const updateField = (key: keyof FormValues, value: string) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // 3️⃣ Keep a reference to the form now
    //    Why? event.currentTarget is cleared by React after the first await, so we must read it before awaiting anything
    const form = event.currentTarget;

    if (status === "sending") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    // 4️⃣ Move focus to the first invalid field
    //    Why? Keyboard and screen reader users land exactly where they need to fix something
    const firstInvalidKey = (
      Object.keys(nextErrors) as (keyof FormValues)[]
    )[0];
    if (firstInvalidKey) {
      const field = form.elements.namedItem(firstInvalidKey);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    // 5️⃣ Honeypot check
    //    Why? Real users never see this hidden field, but bots fill every input.
    //    If it has a value we pretend to succeed and send nothing, so the bot learns nothing
    if (new FormData(form).get("_gotcha")) {
      setStatus("success");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(site.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      // 6️⃣ fetch only throws on network failure, not on HTTP errors like 400 or 500
      //    Why check response.ok? Otherwise a rejected message would be shown to the user as a success
      if (!response.ok)
        throw new Error(`Form service responded with ${response.status}`);

      setValues(initialValues);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    // 7️⃣ noValidate turns off the browser's built-in popups
    //    Why? We show our own messages next to each field, so the experience is consistent in every browser
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <FormField
        id="name"
        label="Name"
        value={values.name}
        onChange={(value) => updateField("name", value)}
        autoComplete="name"
        error={errors.name}
      />
      <FormField
        id="email"
        label="Email"
        type="email"
        value={values.email}
        onChange={(value) => updateField("email", value)}
        autoComplete="email"
        error={errors.email}
      />
      <FormField
        id="message"
        label="Message"
        multiline
        value={values.message}
        onChange={(value) => updateField("message", value)}
        error={errors.message}
      />

      {/* 8️⃣ Honeypot field: hidden from sight and from assistive technology, skipped by the Tab key */}
      <div aria-hidden="true" className="sr-only">
        <label>
          Leave this field empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
        </Button>

        {/* 9️⃣ role="status" is a polite live region
            Why always rendered? A live region must already exist in the page before its text changes,
            otherwise screen readers may not announce the update */}
        <p
          role="status"
          className={`text-sm ${
            status === "success"
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {status === "success" &&
            "Thanks, your message was sent. I will reply by email."}
          {status === "error" &&
            `Something went wrong. Please try again, or email me at ${site.email}.`}
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
