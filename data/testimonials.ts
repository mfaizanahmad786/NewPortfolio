/**
 * Testimonials section copy.
 *
 * These quotes are placeholders so the section can go live; Faizan will edit
 * the wording later. Keep each quote to two or three short sentences.
 *
 * Fields
 *  - quote           the testimonial text (no wrapping quotation marks)
 *  - name            the person’s name
 *  - company         shown on the line under the name
 *  - logo            optional path under /public, used as the avatar and the flip-side mark
 *  - logoBackground  "cream" sits a transparent mark on a cream disc; omit for logos that already have a background
 *  - initials        used when there is no logo (a circular monogram, e.g. "SI")
 */
export type Testimonial = {
  quote: string;
  name: string;
  company: string;
  logo?: string;
  logoBackground?: "cream";
  initials?: string;
};

export const testimonials = {
  heading: "Testimonials",
  items: [
    {
      quote:
        "Faizan brought a calm, careful eye to our website and the interpreter platform. The web and mobile apps feel consistent and easy to use, and he was thoughtful about the details that matter to our clients. It has been a pleasure working with him.",
      name: "Yousaf Rasouli",
      company: "Speed Speak",
      logo: "/testimonials/speed-speak.png",
      logoBackground: "cream" as const,
    },
    {
      quote:
        "Working with Faizan on my website was straightforward from the first conversation to launch. He listened closely, kept the design clean, and made changes quickly whenever I asked. I would gladly work with him again.",
      name: "Saad Idrees",
      company: "Private Client",
      initials: "SI",
    },
    {
      quote:
        "Faizan joined us as an AI intern and quickly became someone the team could rely on. He approached the work with curiosity and care, and he was always ready to help others think through a problem. I was glad to have him on the team.",
      name: "Jahanzaib Ahmed",
      company: "Taleemabad",
      logo: "/testimonials/taleemabad.png",
    },
    {
      quote:
        "Faizan has been a steady, thoughtful presence on our engineering team. He takes real care with the internal tools and the remittance app, and he is the kind of teammate who makes the work around him clearer. I value how he approaches both the product and the people building it.",
      name: "Abuzar Zia",
      company: "Saak Remit",
      logo: "/testimonials/saak-remit.png",
      logoBackground: "cream" as const,
    },
  ] satisfies Testimonial[],
};
