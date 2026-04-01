import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ComponentType, ReactNode } from "react";

import { Badge } from "./Badge";

const BadgeWithVariant = Badge as unknown as ComponentType<{
	children: ReactNode;
	variant?: "primary" | "secondary" | "subtle";
	className?: string;
}>;

describe("Badge", () => {
	it("renders content", () => {
		render(<Badge>TypeScript</Badge>);

		expect(screen.getByText("TypeScript")).toBeInTheDocument();
	});

	it("renders a span by default", () => {
		const { container } = render(<Badge>Default element</Badge>);

		expect(container.firstElementChild?.tagName).toBe("SPAN");
	});

	it("applies default badge classes", () => {
		const { container } = render(<Badge>Default classes</Badge>);
		const root = container.firstElementChild;

		expect(root).toHaveClass("inline-flex");
		expect(root).toHaveClass("items-center");
		expect(root).toHaveClass("rounded-full");
		expect(root).toHaveClass("text-xs");
		expect(root).toHaveClass("font-medium");
	});

	it("uses subtle variant classes by default", () => {
		const { container } = render(<Badge>Default subtle</Badge>);
		const root = container.firstElementChild;

		expect(root).toHaveClass("bg-surface-2");
		expect(root).toHaveClass("text-muted-foreground");
	});

	it("applies expected primary variant classes", () => {
		const { container } = render(
			<BadgeWithVariant variant="primary">Primary</BadgeWithVariant>,
		);
		const root = container.firstElementChild;

		expect(root).toHaveClass("bg-primary");
		expect(root).toHaveClass("text-primary-foreground");
	});

	it("applies expected secondary variant classes", () => {
		const { container } = render(
			<BadgeWithVariant variant="secondary">Secondary</BadgeWithVariant>,
		);
		const root = container.firstElementChild;

		expect(root).toHaveClass("border");
		expect(root).toHaveClass("border-border");
		expect(root).toHaveClass("bg-surface");
		expect(root).toHaveClass("text-foreground");
	});

	it("applies expected subtle variant classes", () => {
		const { container } = render(
			<BadgeWithVariant variant="subtle">Subtle</BadgeWithVariant>,
		);
		const root = container.firstElementChild;

		expect(root).toHaveClass("bg-surface-2");
		expect(root).toHaveClass("text-muted-foreground");
	});

	it("merges custom className with defaults", () => {
		const { container } = render(
			<Badge className="px-3 py-1">Custom</Badge>,
		);
		const root = container.firstElementChild;

		expect(root).toHaveClass("inline-flex");
		expect(root).toHaveClass("px-3");
		expect(root).toHaveClass("py-1");
	});
});
