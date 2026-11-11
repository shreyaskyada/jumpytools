import { Metadata } from "next";
import Container from "@/components/layout/Container";
import { Mail, MessageSquare } from "lucide-react";
import { SITE_URL } from "@/config/site";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us - Jumpytools",
  description: "Get in touch with the Jumpytools team for feedback, feature requests, or bug reports.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <Container className="py-12 max-w-4xl">
      <div className="max-w-2xl mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground mb-4">
          Contact Us
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Have a feature request, found a bug, or want to suggest a new tool? We read every message. Email us directly or use the form below, which opens your email app with your message ready to send.
        </p>
      </div>

      <hr className="border-border mb-10" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Support channels card */}
        <div className="md:col-span-1 flex flex-col gap-6">
          <div className="flex flex-col gap-4 p-6 border border-border/80 bg-card rounded-2xl">
            <h3 className="font-bold text-foreground text-base flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Email Support
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              For general inquiries, business conversations, or feedback, email us directly at:
            </p>
            <a
              href="mailto:support@jumpytools.com"
              className="text-sm font-bold text-primary hover:underline mt-1"
            >
              support@jumpytools.com
            </a>
          </div>

          <div className="flex flex-col gap-4 p-6 border border-border/80 bg-card rounded-2xl">
            <h3 className="font-bold text-foreground text-base flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Feature Requests
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Missing a tool you use every week, or found an edge case one of our tools gets wrong? Tell us the exact input and what you expected. Bug reports with a reproducible example get fixed fastest.
            </p>
          </div>
        </div>

        {/* Contact Form UI */}
        <div className="md:col-span-2 border border-border/80 bg-card rounded-2xl p-6 sm:p-8">
          <h2 className="text-lg font-bold text-foreground mb-6">Send a Message</h2>
          
          <ContactForm />
        </div>
      </div>
    </Container>
  );
}
