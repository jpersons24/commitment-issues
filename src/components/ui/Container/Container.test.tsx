import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import {Container} from "./Container";

describe("Container", () => {
	it("renders children", () => {
		render(
			<Container>
				<p>Inside container</p>
			</Container>,
		);

		expect(screen.getByText("Inside container")).toBeInTheDocument();
	});

	it("renders a div by default", () => {
		const { container } = render(<Container>Default element</Container>);

		expect(container.firstElementChild?.tagName).toBe("DIV");
	});

	it("applies the default layout classes", () => {
		const { container } = render(<Container>Layout classes</Container>);
		const root = container.firstElementChild;

		expect(root).toHaveClass("mx-auto");
		expect(root).toHaveClass("w-full");
		expect(root).toHaveClass("max-w-6xl");
		expect(root).toHaveClass("px-4");
		expect(root).toHaveClass("sm:px-6");
		expect(root).toHaveClass("lg:px-8");
	});

	it("merges custom className with defaults", () => {
		const { container } = render(
			<Container className="bg-surface py-8">Custom classes</Container>,
		);
		const root = container.firstElementChild;

		expect(root).toHaveClass("mx-auto");
		expect(root).toHaveClass("bg-surface");
		expect(root).toHaveClass("py-8");
	});

	it("supports rendering as a different element via as prop", () => {
		const { container } = render(
			<Container as="main">Semantic element</Container>,
		);

		expect(container.firstElementChild?.tagName).toBe("MAIN");
	});
});
