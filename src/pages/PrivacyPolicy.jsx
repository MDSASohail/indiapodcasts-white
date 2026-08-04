import { motion } from "framer-motion";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";

const Section = ({ number, title, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="mb-10"
  >
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0">
        <span className="text-primary text-xs font-black">{number}</span>
      </div>
      <h2 className="text-xl font-heading font-bold text-white">{title}</h2>
    </div>
    <div className="ml-11 text-gray-300 text-sm leading-relaxed space-y-3">
      {children}
    </div>
  </motion.div>
);

const BulletList = ({ items }) => (
  <ul className="space-y-2 mt-2">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const PrivacyPolicy = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="IndiaPodcasts Privacy Policy — Learn how we collect, use and protect your personal information."
      />

      {/* Hero */}
      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        </div>
        <Container className="py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              Legal
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-muted text-base">
              Last updated: January 1, 2024
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-14 max-w-4xl">

        {/* Intro Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-primary/10 border border-primary/30 rounded-2xl p-6 mb-12"
        >
          <p className="text-gray-300 text-sm leading-relaxed">
            At <span className="text-primary font-semibold">IndiaPodcasts</span>,
            your privacy is our priority. This Privacy Policy explains in detail
            how we collect, use, disclose, and safeguard your information when
            you visit our website{" "}
            <span className="text-primary">indiapodcasts.in</span>, listen to
            our podcasts, watch our videos, read our blogs, or interact with us
            in any way. Please read this policy carefully. If you disagree with
            its terms, please discontinue use of the site.
          </p>
        </motion.div>

        <div className="bg-card border border-border rounded-2xl p-8 md:p-10">

          <Section number="1" title="Who We Are">
            <p>
              IndiaPodcasts is a National Audio-Video Podcast Channel founded
              in 2020 by Financial Journalist Anku Goyal. We are headquartered
              in New Delhi, India. Our platform covers topics including Health
              &amp; Lifestyle, Finance, Politics, and Art &amp; Entertainment.
            </p>
            <p>
              For any privacy-related concerns, you may contact us at:{" "}
              <a
                href="mailto:contact@indiapodcasts.in"
                className="text-primary hover:underline"
              >
                contact@indiapodcasts.in
              </a>
            </p>
          </Section>

          <Section number="2" title="Information We Collect">
            <p>
              We collect several types of information from and about users of
              our website, including:
            </p>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                2.1 Information You Provide Directly
              </p>
              <BulletList
                items={[
                  "Name and email address when you subscribe to our newsletter",
                  "Name, email, phone number and message when you submit a contact form",
                  "Name, designation, organization, bio and social links when you submit a guest pitch",
                  "Name, email and comment content when you post a comment on our blog or episodes",
                  "Any other information you voluntarily choose to provide to us",
                ]}
              />
            </div>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                2.2 Information Collected Automatically
              </p>
              <BulletList
                items={[
                  "IP address and approximate geographic location",
                  "Browser type, version, and operating system",
                  "Pages you visit on our website and time spent on each page",
                  "Referring website or source that brought you to our site",
                  "Device information including device type and screen resolution",
                  "Clickstream data showing your navigation through our site",
                  "Date and time of your visits",
                ]}
              />
            </div>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                2.3 Information from Third Parties
              </p>
              <BulletList
                items={[
                  "Analytics data from Google Analytics and similar services",
                  "Embedded content from YouTube, Spotify, Spreaker and other podcast platforms",
                  "Social media interactions when you share or engage with our content",
                ]}
              />
            </div>
          </Section>

          <Section number="3" title="How We Use Your Information">
            <p>
              We use the information we collect for the following purposes:
            </p>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                3.1 To Provide and Improve Our Services
              </p>
              <BulletList
                items={[
                  "To operate and maintain our website and podcast platform",
                  "To personalise your experience and deliver content relevant to your interests",
                  "To improve our website, services, and content based on your feedback",
                  "To understand how our audience engages with our content",
                  "To monitor and analyse usage patterns and trends",
                ]}
              />
            </div>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                3.2 To Communicate With You
              </p>
              <BulletList
                items={[
                  "To send you newsletters and episode updates you have subscribed to",
                  "To respond to your enquiries, comments and requests",
                  "To notify you about changes to our website or services",
                  "To review and respond to guest pitch submissions",
                  "To send you important administrative information",
                ]}
              />
            </div>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                3.3 For Legal and Security Purposes
              </p>
              <BulletList
                items={[
                  "To comply with applicable laws and regulations",
                  "To enforce our Terms of Service",
                  "To detect, prevent and address technical issues or fraud",
                  "To protect the rights, property, or safety of IndiaPodcasts, our users, or others",
                ]}
              />
            </div>
          </Section>

          <Section number="4" title="Cookies and Tracking Technologies">
            <p>
              We use cookies and similar tracking technologies to track
              activity on our website and hold certain information. Cookies are
              small data files placed on your device when you visit a website.
            </p>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                Types of Cookies We Use
              </p>
              <BulletList
                items={[
                  "Essential Cookies — Required for the website to function properly. These cannot be disabled.",
                  "Analytics Cookies — Help us understand how visitors interact with our website (e.g., Google Analytics).",
                  "Preference Cookies — Remember your settings and preferences for a better experience.",
                  "Third-Party Cookies — Set by embedded content from YouTube, Spotify, and other platforms.",
                ]}
              />
            </div>

            <p className="mt-4">
              You can instruct your browser to refuse all cookies or to
              indicate when a cookie is being sent. However, if you do not
              accept cookies, some portions of our website may not function
              properly. You can also opt out of Google Analytics by installing
              the{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Google Analytics Opt-out Browser Add-on
              </a>
              .
            </p>
          </Section>

          <Section number="5" title="Sharing of Your Information">
            <p>
              We do not sell, trade, or rent your personal information to third
              parties for their marketing purposes. We may share your
              information only in the following circumstances:
            </p>
            <BulletList
              items={[
                "With Service Providers — Trusted third-party vendors who assist us in operating our website, conducting our business, or serving our users, provided they agree to keep this information confidential.",
                "With Analytics Partners — We share anonymised, aggregated data with analytics providers such as Google Analytics to help us understand website performance.",
                "For Legal Compliance — We may disclose your information if required by law, court order, or governmental authority.",
                "For Business Transfers — In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred to the acquiring entity.",
                "With Your Consent — We may share your information in any other circumstance with your explicit consent.",
              ]}
            />
          </Section>

          <Section number="6" title="Embedded Content and Third-Party Platforms">
            <p>
              Our website includes embedded content from third-party platforms
              such as YouTube, Spotify, Spreaker, Apple Podcasts, JioSaavn,
              Google Podcasts, and Castbox. Embedded content from these
              websites behaves in the same way as if you had visited those
              websites directly.
            </p>
            <p>
              These third-party platforms may collect data about you, use
              cookies, embed additional third-party tracking, and monitor your
              interaction with that embedded content. We encourage you to
              review the privacy policies of these platforms:
            </p>
            <BulletList
              items={[
                "YouTube / Google — policies.google.com/privacy",
                "Spotify — spotify.com/legal/privacy-policy",
                "Apple Podcasts — apple.com/legal/privacy",
                "Spreaker — spreaker.com/privacy",
              ]}
            />
          </Section>

          <Section number="7" title="Data Retention">
            <p>
              We retain your personal information only for as long as necessary
              to fulfil the purposes for which it was collected, including:
            </p>
            <BulletList
              items={[
                "Newsletter subscriptions — Retained until you unsubscribe",
                "Contact form submissions — Retained for up to 2 years for correspondence records",
                "Blog comments — Retained indefinitely unless you request deletion",
                "Guest pitch submissions — Retained for up to 1 year after the submission date",
                "Analytics data — Retained in anonymised form for up to 26 months",
              ]}
            />
            <p className="mt-3">
              When retention periods expire, we securely delete or anonymise
              your personal information.
            </p>
          </Section>

          <Section number="8" title="Data Security">
            <p>
              We implement appropriate technical and organisational measures to
              protect your personal information against unauthorised access,
              alteration, disclosure, or destruction. These measures include:
            </p>
            <BulletList
              items={[
                "SSL/TLS encryption for all data transmitted between your browser and our servers",
                "Secure, encrypted storage of all personal data in our databases",
                "Regular security audits and vulnerability assessments",
                "Restricted access to personal data — only authorised personnel can access it",
                "Password hashing using industry-standard bcrypt algorithm",
                "Rate limiting and protection against brute-force attacks",
              ]}
            />
            <p className="mt-3">
              However, no method of transmission over the internet or
              electronic storage is 100% secure. While we strive to use
              commercially acceptable means to protect your personal
              information, we cannot guarantee its absolute security.
            </p>
          </Section>

          <Section number="9" title="Your Rights">
            <p>
              Depending on your location, you may have the following rights
              regarding your personal information:
            </p>
            <BulletList
              items={[
                "Right to Access — You can request a copy of the personal information we hold about you.",
                "Right to Correction — You can request that we correct any inaccurate or incomplete information.",
                "Right to Deletion — You can request that we delete your personal information, subject to certain legal obligations.",
                "Right to Withdraw Consent — You can withdraw your consent at any time where we rely on consent to process your data.",
                "Right to Unsubscribe — You can unsubscribe from our newsletter at any time using the unsubscribe link in any email.",
                "Right to Object — You can object to our processing of your personal data in certain circumstances.",
              ]}
            />
            <p className="mt-3">
              To exercise any of these rights, please contact us at{" "}
              <a
                href="mailto:contact@indiapodcasts.in"
                className="text-primary hover:underline"
              >
                contact@indiapodcasts.in
              </a>
              . We will respond to your request within 30 days.
            </p>
          </Section>

          <Section number="10" title="Children's Privacy">
            <p>
              Our website is not directed at children under the age of 13. We
              do not knowingly collect personal information from children under
              13. If you are a parent or guardian and believe your child has
              provided us with personal information, please contact us
              immediately at{" "}
              <a
                href="mailto:contact@indiapodcasts.in"
                className="text-primary hover:underline"
              >
                contact@indiapodcasts.in
              </a>{" "}
              and we will take steps to delete such information.
            </p>
          </Section>

          <Section number="11" title="Links to Other Websites">
            <p>
              Our website may contain links to third-party websites that are
              not operated by us. We have no control over, and assume no
              responsibility for, the content, privacy policies, or practices
              of any third-party sites. We strongly advise you to review the
              privacy policy of every site you visit.
            </p>
          </Section>

          <Section number="12" title="Changes to This Privacy Policy">
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our practices, technology, legal requirements, or other
              factors. When we make changes, we will:
            </p>
            <BulletList
              items={[
                "Update the 'Last updated' date at the top of this page",
                "Post a notice on our website informing users of significant changes",
                "Where required by law, notify you by email",
              ]}
            />
            <p className="mt-3">
              We encourage you to review this Privacy Policy periodically to
              stay informed about how we protect your information. Your
              continued use of our website after any changes constitutes
              acceptance of the updated policy.
            </p>
          </Section>

          <Section number="13" title="Governing Law">
            <p>
              This Privacy Policy is governed by and construed in accordance
              with the laws of India, including the Information Technology Act,
              2000 and the Information Technology (Amendment) Act, 2008. Any
              disputes arising in connection with this policy shall be subject
              to the exclusive jurisdiction of the courts in New Delhi, India.
            </p>
          </Section>

          <Section number="14" title="Contact Us">
            <p>
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or our data practices, please do not hesitate to
              contact us:
            </p>
            <div className="mt-4 bg-darker border border-border rounded-xl p-5">
              <p className="text-white font-semibold text-sm mb-3">
                IndiaPodcasts — Privacy Team
              </p>
              <BulletList
                items={[
                  "Email: contact@indiapodcasts.in",
                  "Website: indiapodcasts.in/contact",
                  "Address: New Delhi, India",
                  "Response Time: Within 30 business days",
                ]}
              />
            </div>
          </Section>

        </div>
      </Container>
    </>
  );
};

export default PrivacyPolicy;