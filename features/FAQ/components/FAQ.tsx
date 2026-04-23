import { FAQToggle } from "./FAQToggle";

const faqs = [
  {
    question: "What is Banana Editor?",
    answer:
      "Banana Editor is an advanced AI image editing studio that transforms your photos through intelligent prompt understanding and character consistency. It specializes in natural language-driven edits while preserving scene integrity and delivering high-resolution results.",
  },
  {
    question: "How does Banana Editor differ from other AI image editors?",
    answer:
      "Unlike traditional image editors, Banana Editor combines intelligent prompt understanding with consistent character editing and superior scene preservation. Our AI maintains character identity across edits while ensuring realistic style transformations and reliable multi-character adjustments.",
  },
  {
    question: "Can Banana Editor be used for professional projects?",
    answer:
      "Absolutely. Banana Editor's high-resolution image rendering and professional-grade AI transformations make it perfect for commercial photography, content creation, marketing materials, and professional image editing workflows.",
  },
  {
    question: "What kind of edits does Banana Editor support?",
    answer:
      "Banana Editor supports natural language descriptions for image edits, including character modifications, style transformations, scene adjustments, and multi-character editing. Simply describe your desired changes, and our AI handles the complex editing process.",
  },
  {
    question: "Is Banana Editor suitable for beginners?",
    answer:
      "Yes! Banana Editor's intuitive natural language interface makes professional image editing accessible to everyone. Beginners can achieve stunning results by simply describing their vision, while professionals can leverage advanced features for complex editing workflows.",
  },
  {
    question: "How fast is Banana Editor's Image processing?",
    answer:
      "Banana Editor delivers rapid image transformations thanks to our optimized AI architecture. Most edits are completed within seconds, allowing for quick iterations and efficient creative workflows without compromising quality.",
  },
  {
    question: "Can Banana Editor handle multiple characters in one image?",
    answer:
      "Absolutely. Banana Editor excels at reliable multi-character adjustments, maintaining character consistency across complex scenes. Our AI can edit multiple people or objects while preserving their individual characteristics and relationships.",
  },
];

export function FAQ() {
  return (
    <section className="py-24 px-4 max-w-3xl mx-auto w-full">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="flex flex-col">
        {faqs.map((faq, index) => (
          <FAQToggle key={index} question={faq.question}>
            {/* The answer is rendered by the Server Component and passed as children */}
            <p>{faq.answer}</p>
          </FAQToggle>
        ))}
      </div>
    </section>
  );
}
