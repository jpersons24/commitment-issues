import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Card } from "./Card";

describe("Card", () => {
	it("renders children", () => {
		render(
			<Card>
				<p>Card content</p>
			</Card>,
		);

		expect(screen.getByText("Card content")).toBeInTheDocument();
	});

	it("renders a div by default", () => {
		const { container } = render(<Card>Default element</Card>);

		expect(container.firstElementChild?.tagName).toBe("DIV");
	});

	it("applies default surface styles", () => {
		const { container } = render(<Card>Surface styles</Card>);
		const root = container.firstElementChild;

		expect(root).toHaveClass("rounded-xl");
		expect(root).toHaveClass("border");
		expect(root).toHaveClass("border-border");
		expect(root).toHaveClass("bg-surface");
		expect(root).toHaveClass("shadow-sm");
	});

	it("merges custom className with defaults", () => {
		const { container } = render(
			<Card className="p-6 ring-1 ring-border">Custom classes</Card>,
		);
		const root = container.firstElementChild;

		expect(root).toHaveClass("rounded-xl");
		expect(root).toHaveClass("p-6");
		expect(root).toHaveClass("ring-1");
	});

	it("supports rendering as a different element via as prop", () => {
		const { container } = render(
			<Card as="article">Semantic element</Card>,
		);

		expect(container.firstElementChild?.tagName).toBe("ARTICLE");
	});
});
