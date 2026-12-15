import { Container, Section, SectionHeading, Button, Card, Reveal } from "@/components/ui";
import { HeroSection } from "@/components/hero";
import { CTASection } from "@/components/sections";
import { TestimonialCard, VideoTestimonialCard } from "@/components/cards";
import { TESTIMONIALS, PROGRAMMES } from "@/constants/content";
import {
  generatePageMetadata,
  generateStructuredData,
  generateWebPageSchema,
} from "@/lib/metadata";
import { SITE_CONFIG } from "@/constants";

const TITLE = "Testimonials";
const DESCRIPTION =
  "Read what parents and students say about Budding Voice programmes and how our Communication & Leadership Centre makes a difference.";
const PATH = "/testimonials";

/** Written testimonials are placeholders; set to true once real ones are ready. */
const SHOW_WRITTEN_TESTIMONIALS = false;

export const metadata = generatePageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: `${SITE_CONFIG.url}${SITE_CONFIG.placeholderImage}`,
});

export default function Testimonials() {
  const schema = generateWebPageSchema(
    `${TITLE} | ${SITE_CONFIG.name}`,
    DESCRIPTION,
    `${SITE_CONFIG.url}${PATH}`,
    [
      { name: "Home", url: SITE_CONFIG.url },
      { name: "Testimonials", url: `${SITE_CONFIG.url}${PATH}` },
    ]
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateStructuredData(schema)}
      />
      {/* Hero Section */}
      <HeroSection
        eyebrow="Community Voices"
        headline="What Parents & Students Say"
        supportingText="Read real experiences from our learning community. Parents and students share how Budding Voice has made a difference in their communication and confidence journey."
        showVisual={false}
      />

      {/* Testimonials Grid */}
      <Section padding="lg">
        <Container>
          <div className="mb-12">
            <SectionHeading
              title="Learning Stories"
              subtitle="These testimonials represent the experiences of our community members across different programmes."
              centered={false}
              maxWidth={false}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
            <Reveal className="mx-auto w-full max-w-96 lg:max-w-none">
              <VideoTestimonialCard
                youtubeId="Hw67siNeg4Q"
                name="Le Xuan's Mum"
                role="Parent"
                orientation="portrait"
              />
            </Reveal>
            <div className="grid gap-6">
              <Reveal index={1}>
                <VideoTestimonialCard
                  youtubeId="dd6M9EyjyKo"
                  name="Kheshandra & Nandhana's Mum"
                  role="Parent"
                  orientation="landscape"
                />
              </Reveal>
              <Reveal index={2}>
                <VideoTestimonialCard
                  youtubeId="Fg-6HPHs3Q0"
                  name="Pui Yinn & Pui Yann's Dad"
                  role="Parent"
                  orientation="landscape"
                />
              </Reveal>
            </div>
          </div>

          {SHOW_WRITTEN_TESTIMONIALS && (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map((testimonial, index) => (
                <Reveal key={testimonial.id} index={index} delay={0.05}>
                  <TestimonialCard
                    quote={testimonial.quote}
                    name={testimonial.author}
                    role={testimonial.role}
                    programme={testimonial.programme}
                    type={testimonial.type}
                    isPlaceholder={testimonial.isPlaceholder}
                    className="h-full"
                  />
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </Section>

      {/* Programme Connection Section */}
      <Section alternateBackground padding="lg">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              title="Meet Our Programmes"
              subtitle="Each testimonial relates to one of our programmes designed for different age groups and learning needs."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(PROGRAMMES).map(([id, programme], index) => (
                <Reveal key={id} index={index}>
                  <Card className="flex h-full flex-col">
                    <h3 className="mb-1 text-xl font-bold text-orange">
                      {programme.name}
                    </h3>
                    <p className="mb-3 text-sm font-medium text-text-secondary">
                      Age {programme.age}
                    </p>
                    <p className="flex-1 text-text-secondary">
                      {programme.description}
                    </p>
                    <div className="mt-4">
                      <Button
                        variant="secondary"
                        size="sm"
                        href={`/programmes/${id}`}
                      >
                        Learn More
                      </Button>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Ready to Join CTA Section */}
      <CTASection
        title="Ready to Start Your Journey?"
        subtitle="Book a trial class and experience how Budding Voice can help your child build confidence, express themselves and grow."
      />
    </>
  );
}
