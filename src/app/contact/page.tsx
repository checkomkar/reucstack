import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import { contactFaqs, pageMeta, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact us for 2 free interviews",
  description: "Tell ReucStack which role you are hiring for and get your first two candidate interviews free. We reply within 24 hours.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <PageHero title="Get your first two interviews free" crumbs={[["Contact", "/contact"]]}>
        <p>Tell us the role and how many candidates you have. We reply within 24 hours and can usually start interviewing within 24 to 48 hours of getting the details.</p>
      </PageHero>
      <section className="section contact">
        <div className="wrap contact-grid">
          <ContactForm />
          <address className="contact-info">
            <h2 className="h3">Or reach us directly</h2>
            <dl>
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>Phone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
              <div><dt>Office</dt><dd>{site.city}, {site.country}</dd></div>
              <div><dt>Hours</dt><dd>Monday to Friday, 9 am to 6 pm<br />Saturday, 10 am to 4 pm</dd></div>
            </dl>
          </address>
        </div>
      </section>
      <Faq title="Before you write" items={contactFaqs} />
    </>
  );
}
