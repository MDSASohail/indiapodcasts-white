import { motion } from "framer-motion";
import { Link } from "react-router-dom";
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

const TermsOfService = () => {
  return (
    <>
      <SEOHead
        title="Terms of Service"
        description="IndiaPodcasts Terms of Service — Read our terms and conditions for using our website and services."
      />

      {/* Hero */}
      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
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
              Terms of <span className="gradient-text">Service</span>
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
            Please read these Terms of Service carefully before using the{" "}
            <span className="text-primary font-semibold">IndiaPodcasts</span>{" "}
            website at{" "}
            <span className="text-primary">indiapodcasts.in</span>. By
            accessing or using our website, you agree to be bound by these
            terms. If you disagree with any part of these terms, you may not
            access our website or use our services.
          </p>
        </motion.div>

        <div className="bg-card border border-border rounded-2xl p-8 md:p-10">

          <Section number="1" title="Acceptance of Terms">
            <p>
              By accessing and using IndiaPodcasts website, mobile applications,
              podcast episodes, video content, blog posts, and any other
              services we provide (collectively, the "Services"), you confirm
              that you are at least 13 years of age, have read and understood
              these Terms of Service, and agree to be bound by them.
            </p>
            <p>
              These Terms constitute a legally binding agreement between you
              and IndiaPodcasts. If you are using our Services on behalf of an
              organisation, you represent and warrant that you have the
              authority to bind that organisation to these Terms.
            </p>
          </Section>

          <Section number="2" title="Description of Services">
            <p>
              IndiaPodcasts is a National Audio-Video Podcast Channel that
              provides the following services:
            </p>
            <BulletList
              items={[
                "Audio podcast episodes available on our website and third-party platforms including Spotify, JioSaavn, Apple Podcasts, Spreaker, Google Podcasts, and Castbox",
                "Video podcast episodes available on our website and YouTube channel",
                "Blog posts and written articles covering Health & Lifestyle, Finance, Politics, and Art & Entertainment",
                "A newsletter service delivering curated content to subscribers",
                "A guest pitch submission service for individuals wishing to appear on our show",
                "A comments and community discussion feature on blog posts and episodes",
              ]}
            />
            <p className="mt-3">
              We reserve the right to modify, suspend, or discontinue any part
              of our Services at any time without notice or liability.
            </p>
          </Section>

          <Section number="3" title="Intellectual Property Rights">
            <p>
              All content on IndiaPodcasts, including but not limited to podcast
              episodes, video content, blog posts, articles, photographs,
              graphics, logos, icons, audio clips, and software, is the
              exclusive property of IndiaPodcasts or its content suppliers and
              is protected by Indian and international copyright, trademark,
              and other intellectual property laws.
            </p>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                3.1 What You May Do
              </p>
              <BulletList
                items={[
                  "Access and use our content for personal, non-commercial purposes",
                  "Share links to our content on social media with proper attribution",
                  "Quote brief excerpts from our blog posts with a clear link back to the original",
                  "Download or stream podcast episodes for personal listening on authorised platforms",
                ]}
              />
            </div>

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                3.2 What You May Not Do
              </p>
              <BulletList
                items={[
                  "Reproduce, duplicate, copy, sell, resell, or exploit any portion of our content without express written permission",
                  "Use our content for commercial purposes without authorisation",
                  "Remove any copyright, trademark, or other proprietary notices from our content",
                  "Create derivative works based on our content without permission",
                  "Upload our content to any platform, website, or service other than authorised sharing",
                  "Use automated tools to scrape or download our content in bulk",
                ]}
              />
            </div>

            <p className="mt-3">
              For licensing, syndication, or commercial use enquiries, please
              contact us at{" "}
              <a
                href="mailto:contact@indiapodcasts.in"
                className="text-primary hover:underline"
              >
                contact@indiapodcasts.in
              </a>
              .
            </p>
          </Section>

          <Section number="4" title="User Accounts and Registration">
            <p>
              Currently, IndiaPodcasts does not require user registration to
              access most of our content. However, certain features such as
              commenting, newsletter subscription, and guest pitch submission
              require you to provide personal information.
            </p>
            <p>
              By providing your information, you agree to:
            </p>
            <BulletList
              items={[
                "Provide accurate, current, and complete information",
                "Maintain and promptly update your information to keep it accurate",
                "Take responsibility for all activities that occur under your submitted information",
                "Notify us immediately of any unauthorised use of your information",
              ]}
            />
          </Section>

          <Section number="5" title="User-Generated Content">
            <p>
              Our website allows users to post comments on blog posts and
              podcast episodes. By submitting any content to IndiaPodcasts
              (including comments, feedback, or guest pitches), you:
            </p>
            <BulletList
              items={[
                "Grant IndiaPodcasts a non-exclusive, royalty-free, perpetual, worldwide licence to use, reproduce, modify, publish, and display your content",
                "Represent that you own or have the necessary rights to the content you submit",
                "Confirm that your content does not infringe upon any third-party rights",
                "Accept that we may moderate, edit, or remove your content at our discretion",
              ]}
            />

            <div className="mt-4">
              <p className="text-white font-semibold text-sm mb-2">
                5.1 Prohibited Content
              </p>
              <p>You agree NOT to post content that:</p>
              <BulletList
                items={[
                  "Is defamatory, abusive, harassing, threatening, or invasive of privacy",
                  "Contains hate speech, discrimination, or promotes violence",
                  "Is sexually explicit, obscene, or pornographic",
                  "Infringes upon any intellectual property or proprietary rights",
                  "Contains spam, advertising, or unsolicited commercial messages",
                  "Spreads misinformation, false news, or misleading information",
                  "Violates any applicable local, national, or international law",
                  "Contains malware, viruses, or any other harmful software",
                  "Impersonates any person, organisation, or entity",
                ]}
              />
            </div>

            <p className="mt-3">
              We reserve the right to remove any content that violates these
              guidelines and to terminate access for repeat offenders.
            </p>
          </Section>

          <Section number="6" title="Newsletter Subscription">
            <p>
              By subscribing to our newsletter, you consent to receive
              periodic emails from IndiaPodcasts containing episode updates,
              blog posts, announcements, and other relevant content.
            </p>
            <BulletList
              items={[
                "You may unsubscribe at any time using the unsubscribe link in any email",
                "We will not share your email address with third parties for marketing purposes",
                "We may send transactional emails related to your subscription",
                "Subscription confirmation emails may be sent to verify your email address",
              ]}
            />
          </Section>

          <Section number="7" title="Third-Party Platforms and Embedded Content">
            <p>
              Our website embeds content from third-party platforms including
              YouTube, Spotify, Spreaker, and others. Your use of such embedded
              content is subject to the terms and privacy policies of those
              respective platforms.
            </p>
            <p>
              We are not responsible for the availability, accuracy, or content
              of third-party platforms. Links to third-party websites are
              provided for convenience only and do not constitute endorsement.
            </p>
          </Section>

          <Section number="8" title="Disclaimer of Warranties">
            <p>
              The information and content provided on IndiaPodcasts is for
              general informational and entertainment purposes only. It does not
              constitute professional advice of any kind.
            </p>
            <BulletList
              items={[
                "Financial content is for informational purposes only and does not constitute financial, investment, or tax advice. Always consult a qualified financial advisor.",
                "Health and lifestyle content is for informational purposes only and does not constitute medical advice. Always consult a qualified healthcare professional.",
                "Political content represents the views of individual guests and does not represent the views of IndiaPodcasts.",
                "We make no warranties about the accuracy, completeness, or reliability of any content on our website.",
              ]}
            />
            <p className="mt-3">
              Our Services are provided on an "as is" and "as available" basis
              without any warranties of any kind, either express or implied,
              including but not limited to warranties of merchantability,
              fitness for a particular purpose, or non-infringement.
            </p>
          </Section>

          <Section number="9" title="Limitation of Liability">
            <p>
              To the maximum extent permitted by applicable law, IndiaPodcasts,
              its founders, directors, employees, partners, and affiliates shall
              not be liable for any:
            </p>
            <BulletList
              items={[
                "Indirect, incidental, special, consequential, or punitive damages",
                "Loss of profits, revenue, data, or business opportunities",
                "Damages arising from your use of or inability to use our Services",
                "Damages arising from any content posted by users or third parties",
                "Damages arising from unauthorised access to your data or transmissions",
                "Damages arising from errors, inaccuracies, or omissions in our content",
              ]}
            />
            <p className="mt-3">
              This limitation applies regardless of the legal theory on which
              the claim is based, even if IndiaPodcasts has been advised of the
              possibility of such damages.
            </p>
          </Section>

          <Section number="10" title="Indemnification">
            <p>
              You agree to defend, indemnify, and hold harmless IndiaPodcasts
              and its officers, directors, employees, and agents from and
              against any claims, liabilities, damages, losses, costs, and
              expenses (including reasonable legal fees) arising out of or in
              connection with:
            </p>
            <BulletList
              items={[
                "Your use of our Services in violation of these Terms",
                "Any content you submit, post, or transmit through our website",
                "Your violation of any third-party rights",
                "Your violation of any applicable laws or regulations",
              ]}
            />
          </Section>

          <Section number="11" title="Privacy">
            <p>
              Your use of our Services is also governed by our{" "}
              <Link
                to="/privacy-policy"
                className="text-primary hover:underline"
              >
                Privacy Policy
              </Link>
              , which is incorporated into these Terms by reference. By using
              our Services, you consent to the collection and use of your
              information as described in our Privacy Policy.
            </p>
          </Section>

          <Section number="12" title="Modifications to Terms">
            <p>
              We reserve the right to modify these Terms of Service at any time.
              When we make changes, we will:
            </p>
            <BulletList
              items={[
                "Update the 'Last updated' date at the top of this page",
                "Post a prominent notice on our website for significant changes",
                "Where required by law, notify registered users by email",
              ]}
            />
            <p className="mt-3">
              Your continued use of our Services after any changes to these
              Terms constitutes your acceptance of the new Terms. If you do not
              agree to the modified Terms, you must stop using our Services.
            </p>
          </Section>

          <Section number="13" title="Termination">
            <p>
              We reserve the right to terminate or suspend your access to our
              Services at our sole discretion, without notice, for conduct that
              we believe violates these Terms or is harmful to other users, us,
              third parties, or for any other reason.
            </p>
            <p>
              Upon termination, your right to use our Services will immediately
              cease. All provisions of these Terms which by their nature should
              survive termination shall survive, including ownership provisions,
              warranty disclaimers, indemnity, and limitations of liability.
            </p>
          </Section>

          <Section number="14" title="Governing Law and Dispute Resolution">
            <p>
              These Terms of Service shall be governed by and construed in
              accordance with the laws of India, including the Information
              Technology Act, 2000 and other applicable Indian legislation,
              without regard to its conflict of law provisions.
            </p>
            <p>
              Any disputes arising out of or relating to these Terms or our
              Services shall first be attempted to be resolved through good
              faith negotiation. If negotiation fails, disputes shall be subject
              to the exclusive jurisdiction of the competent courts in New
              Delhi, India.
            </p>
          </Section>

          <Section number="15" title="Severability">
            <p>
              If any provision of these Terms is held to be invalid, illegal,
              or unenforceable under applicable law, such provision shall be
              modified to the minimum extent necessary to make it enforceable,
              or if modification is not possible, it shall be severed from
              these Terms. The remaining provisions shall continue in full
              force and effect.
            </p>
          </Section>

          <Section number="16" title="Entire Agreement">
            <p>
              These Terms of Service, together with our Privacy Policy,
              constitute the entire agreement between you and IndiaPodcasts
              with respect to your use of our Services and supersede all prior
              or contemporaneous agreements, understandings, and
              communications, whether written or oral.
            </p>
          </Section>

          <Section number="17" title="Contact Us">
            <p>
              If you have any questions about these Terms of Service, please
              contact us:
            </p>
            <div className="mt-4 bg-darker border border-border rounded-xl p-5">
              <p className="text-white font-semibold text-sm mb-3">
                IndiaPodcasts — Legal Team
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

export default TermsOfService;