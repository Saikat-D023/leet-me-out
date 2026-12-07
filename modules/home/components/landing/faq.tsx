import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
    {
        q: "Is LeetMeOut free?",
        a: "Yes. Sign up with Google or GitHub and start solving right away.",
    },
    {
        q: "Which languages can I use?",
        a: "JavaScript (Node.js 24), Python 3.14, Java 25, C++ (GCC 15) and Go. In Java, name your class Main.",
    },
    {
        q: "How is my code judged?",
        a: "Your code runs remotely against every test case stored with the problem. Output is compared line by line, ignoring trailing whitespace.",
    },
    {
        q: "What happens when my code doesn't compile?",
        a: "You get the compiler's error message for the submission instead of per-case results, so you can fix it and run again.",
    },
    {
        q: "Can I organize problems?",
        a: "Yes. Create playlists from the problems table and track them from your profile.",
    },
];

export function Faq() {
    return (
        <section id="faq" className="scroll-mt-28 px-4 py-24">
            <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-5">
                <div className="md:col-span-2">
                    <p className="text-sm font-semibold tracking-wide text-amber-600 uppercase dark:text-amber-400">FAQ</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl dark:text-white">Questions, answered</h2>
                </div>
                <Accordion type="single" collapsible className="md:col-span-3">
                    {faqs.map((faq) => (
                        <AccordionItem key={faq.q} value={faq.q}>
                            <AccordionTrigger className="text-base">{faq.q}</AccordionTrigger>
                            <AccordionContent className="text-neutral-600 dark:text-neutral-400">{faq.a}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
