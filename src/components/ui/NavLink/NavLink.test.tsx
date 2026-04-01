import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

import { NavLink } from "./NavLink";

vi.mock("next/link", () => ({
	default: ({
		href,
		children,
		...props
	}: {
		href: string;
		children: React.ReactNode;
	}) => (
		<a href={href} {...props}>
			{children}
		</a>
	),
}));

describe("NavLink", () => {
	it("renders a link with label and href", () => {
		render(<NavLink href="/projects">Projects</NavLink>);

		const link = screen.getByRole("link", { name: "Projects" });
		expect(link).toHaveAttribute("href", "/projects");
	});

	it("applies default nav link classes", () => {
		render(<NavLink href="/blog">Blog</NavLink>);

		const link = screen.getByRole("link", { name: "Blog" });
		expect(link).toHaveClass("text-sm");
		expect(link).toHaveClass("font-medium");
		expect(link).toHaveClass("transition-colors");
		expect(link).toHaveClass("no-underline");
		expect(link).toHaveClass("hover:no-underline");
		expect(link).toHaveClass("text-muted-foreground");
		expect(link).toHaveClass("hover:text-foreground");
		expect(link).toHaveClass("hover:bg-surface-2");
		expect(link).toHaveClass("active:bg-surface-2/80");
	});

	it("supports active state styling", () => {
		render(
			<NavLink href="/experience" isActive>
				Experience
			</NavLink>,
		);

		const link = screen.getByRole("link", { name: "Experience" });
		expect(link).toHaveAttribute("aria-current", "page");
		expect(link).toHaveClass("text-foreground");
		expect(link).toHaveClass("bg-surface-2");
		expect(link).not.toHaveClass("text-muted-foreground");
	});

	it("merges custom className with defaults", () => {
		render(
			<NavLink href="/" className="tracking-wide">
				Home
			</NavLink>,
		);

		const link = screen.getByRole("link", { name: "Home" });
		expect(link).toHaveClass("font-medium");
		expect(link).toHaveClass("tracking-wide");
	});
});
