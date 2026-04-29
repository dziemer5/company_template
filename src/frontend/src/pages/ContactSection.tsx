import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContact } from "@/hooks/useQueries";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Phone",
    value: "(239) 555-0182",
    href: "tel:+12395550182",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@aquavision.co",
    href: "mailto:hello@aquavision.co",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "4820 Coastal Way, Naples, FL 34102",
    href: "#",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri 8am–6pm, Sat 9am–2pm",
    href: "#",
  },
];

interface FormState {
  name: string;
  email: string;
  message: string;
}

const EMPTY_FORM: FormState = { name: "", email: "", message: "" };

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const { mutate: submitContact, isPending } = useSubmitContact();

  function validate(): boolean {
    const errs: Partial<FormState> = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "A valid email is required.";
    if (!form.message.trim() || form.message.trim().length < 10)
      errs.message = "Please describe your project (at least 10 characters).";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleChange(field: keyof FormState, value: string) {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    submitContact(
      { name: form.name, email: form.email, message: form.message },
      {
        onSuccess: () => {
          setSubmitted(true);
          setForm(EMPTY_FORM);
          toast.success("Message sent! We'll be in touch within 24 hours.");
        },
        onError: (err) => {
          toast.error(
            "Something went wrong. Please try again or call us directly.",
          );
          console.error(err);
        },
      },
    );
  }

  return (
    <section
      id="contact"
      className="py-20 bg-background"
      data-ocid="contact.section"
    >
      <div className="container">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Badge
            variant="outline"
            className="mb-4 text-primary border-primary/30 font-semibold"
          >
            Get in Touch
          </Badge>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Start Your Project
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Ready to transform your space? Tell us about your vision —
            consultations are free and obligation-free.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Contact info sidebar */}
          <motion.div
            className="lg:col-span-2 space-y-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-primary rounded-2xl p-6 text-primary-foreground mb-6">
              <h3 className="font-display font-bold text-xl mb-2">
                Free Consultation
              </h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                Every project starts with a complimentary on-site consultation
                and design proposal at no cost.
              </p>
            </div>

            {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
              <Card
                key={label}
                className="border shadow-card"
                data-ocid={`contact.info_${label.toLowerCase()}`}
              >
                <CardContent className="p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-0.5">
                      {label}
                    </div>
                    {href.startsWith("#") || href === "#" ? (
                      <div className="text-sm text-foreground break-words">
                        {value}
                      </div>
                    ) : (
                      <a
                        href={href}
                        className="text-sm text-foreground hover:text-primary transition-colors break-words"
                      >
                        {value}
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border shadow-card">
              <CardContent className="p-6 md:p-8">
                {submitted ? (
                  <div
                    className="flex flex-col items-center justify-center py-12 text-center gap-4"
                    data-ocid="contact.success_state"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-foreground">
                      Message Received!
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
                      Thank you for reaching out. A member of our team will
                      contact you within one business day.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setSubmitted(false)}
                      className="mt-2"
                      data-ocid="contact.send_another_button"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                    data-ocid="contact.form"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-name">Full Name</Label>
                        <Input
                          id="contact-name"
                          placeholder="Jane Smith"
                          value={form.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          className={errors.name ? "border-destructive" : ""}
                          data-ocid="contact.name_input"
                        />
                        {errors.name && (
                          <p
                            className="text-xs text-destructive"
                            data-ocid="contact.name_field_error"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-email">Email Address</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          placeholder="jane@example.com"
                          value={form.email}
                          onChange={(e) =>
                            handleChange("email", e.target.value)
                          }
                          className={errors.email ? "border-destructive" : ""}
                          data-ocid="contact.email_input"
                        />
                        {errors.email && (
                          <p
                            className="text-xs text-destructive"
                            data-ocid="contact.email_field_error"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-message">
                        Tell Us About Your Project
                      </Label>
                      <Textarea
                        id="contact-message"
                        placeholder="We're interested in a custom pool with a waterfall feature for our backyard. The space is approx. 40x60 ft..."
                        rows={5}
                        value={form.message}
                        onChange={(e) =>
                          handleChange("message", e.target.value)
                        }
                        className={`resize-none ${errors.message ? "border-destructive" : ""}`}
                        data-ocid="contact.message_textarea"
                      />
                      {errors.message && (
                        <p
                          className="text-xs text-destructive"
                          data-ocid="contact.message_field_error"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold h-11"
                      disabled={isPending}
                      data-ocid="contact.submit_button"
                    >
                      {isPending ? (
                        <>
                          <span className="mr-2 animate-spin inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      We respect your privacy. Your information will never be
                      shared.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
