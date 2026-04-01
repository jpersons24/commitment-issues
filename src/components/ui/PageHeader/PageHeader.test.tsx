import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { PageHeader } from "./PageHeader";

describe("PageHeader", () => {
	it("renders the title as a level-one heading", () => {
		render(<PageHeader title="Projects" />);

		expect(
			screen.getByRole("heading", { level: 1, name: "Projects" }),
		).toBeInTheDocument();
	});

	it("renders description when provided", () => {
		render(
			<PageHeader
				title="Experience"
				description="Roles, outcomes, and technical scope"
			/>,
		);

		expect(
			screen.getByText("Roles, outcomes, and technical scope"),
		).toBeInTheDocument();
	});

	it("renders optional actions", () => {
		render(
			<PageHeader
				title="Blog"
				actions={<button type="button">Subscribe</button>}
			/>,
		);

		expect(
			screen.getByRole("button", { name: "Subscribe" }),
		).toBeInTheDocument();
	});

	it("applies default layout classes", () => {
		const { container } = render(<PageHeader title="Home" />);
		const root = container.firstElementChild;

		expect(root).toHaveClass("flex");
		expect(root).toHaveClass("items-start");
		expect(root).toHaveClass("justify-between");
		expect(root).toHaveClass("gap-4");
	});

	it("merges custom className with defaults", () => {
		const { container } = render(
			<PageHeader title="Home" className="border-b pb-6" />,
		);
		const root = container.firstElementChild;

		expect(root).toHaveClass("flex");
		expect(root).toHaveClass("border-b");
		expect(root).toHaveClass("pb-6");
	});
});
