import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Section } from "./Section";

describe("Section", () => {
	it("renders children", () => {
		render(
			<Section>
				<p>Section content</p>
			</Section>,
		);

		expect(screen.getByText("Section content")).toBeInTheDocument();
	});

	it("renders a section element by default", () => {
		const { container } = render(<Section>Default element</Section>);

		expect(container.firstElementChild?.tagName).toBe("SECTION");
	});

	it("applies default spacing classes", () => {
		const { container } = render(<Section>Spacing classes</Section>);
		const root = container.firstElementChild;

		expect(root).toHaveClass("py-12");
		expect(root).toHaveClass("md:py-16");
		expect(root).toHaveClass("lg:py-20");
	});

	it("merges custom className with defaults", () => {
		const { container } = render(
			<Section className="bg-surface border-b">Custom classes</Section>,
		);
		const root = container.firstElementChild;

		expect(root).toHaveClass("py-12");
		expect(root).toHaveClass("bg-surface");
		expect(root).toHaveClass("border-b");
	});

	it("supports rendering as a different element via as prop", () => {
		const { container } = render(
			<Section as="main">Semantic element</Section>,
		);

		expect(container.firstElementChild?.tagName).toBe("MAIN");
	});
});
