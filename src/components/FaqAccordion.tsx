// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { FaqItem } from "../lib/seo";

type FaqAccordionProps = {
	items: readonly FaqItem[];
	headingId: string;
	headingText: string;
};

export function FaqAccordion({
	items,
	headingId,
	headingText,
}: FaqAccordionProps) {
	return (
		<section className="faq-accordion" aria-labelledby={headingId}>
			<h2 id={headingId} className="faq-heading">
				{headingText}
			</h2>
			<div className="faq-list">
				{items.map((item) => (
					<details className="faq-item" key={item.question}>
						<summary className="faq-summary">{item.question}</summary>
						<div className="faq-answer">
							<p>{item.answer}</p>
						</div>
					</details>
				))}
			</div>
		</section>
	);
}
