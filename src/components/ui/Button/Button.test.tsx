import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { Button } from "./Button";

describe("Button", () => {
	it("renders button text", () => {
		render(<Button>Read more</Button>);

		expect(
			screen.getByRole("button", { name: "Read more" }),
		).toBeInTheDocument();
	});

	it("renders a native button by default", () => {
		render(<Button>Default</Button>);

		const button = screen.getByRole("button", { name: "Default" });
		expect(button.tagName).toBe("BUTTON");
		expect(button).toHaveAttribute("type", "button");
	});

	it("applies base button classes", () => {
		render(<Button>Base classes</Button>);

		const button = screen.getByRole("button", { name: "Base classes" });
		expect(button).toHaveClass("inline-flex");
		expect(button).toHaveClass("items-center");
		expect(button).toHaveClass("justify-center");
		expect(button).toHaveClass("rounded-md");
		expect(button).toHaveClass("font-medium");
		expect(button).toHaveClass("transition-colors");
	});

	it("uses primary variant classes by default", () => {
		render(<Button>Primary by default</Button>);

		const button = screen.getByRole("button", {
			name: "Primary by default",
		});
		expect(button).toHaveClass("bg-primary");
		expect(button).toHaveClass("text-primary-foreground");
		expect(button).toHaveClass("hover:bg-primary/90");
	});

	it("applies expected primary variant classes", () => {
		render(<Button variant={"primary" as never}>Primary action</Button>);

		const button = screen.getByRole("button", { name: "Primary action" });
		expect(button).toHaveClass("bg-primary");
		expect(button).toHaveClass("text-primary-foreground");
		expect(button).toHaveClass("hover:bg-primary/90");
	});

	it("applies expected secondary variant classes", () => {
		render(
			<Button variant={"secondary" as never}>Secondary action</Button>,
		);

		const button = screen.getByRole("button", {
			name: "Secondary action",
		});
		expect(button).toHaveClass("bg-surface-2");
		expect(button).toHaveClass("text-foreground");
		expect(button).toHaveClass("border");
		expect(button).toHaveClass("border-border");
		expect(button).toHaveClass("hover:bg-muted");
	});

	it("applies expected ghost variant classes", () => {
		render(<Button variant="ghost">Ghost action</Button>);

		const button = screen.getByRole("button", { name: "Ghost action" });
		expect(button).toHaveClass("bg-transparent");
		expect(button).toHaveClass("text-foreground");
		expect(button).toHaveClass("hover:bg-surface-2");
	});

	it("merges custom className with defaults", () => {
		render(<Button className="w-full">Full width</Button>);

		const button = screen.getByRole("button", { name: "Full width" });
		expect(button).toHaveClass("inline-flex");
		expect(button).toHaveClass("w-full");
	});
});
