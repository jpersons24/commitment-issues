import React from "react";

export interface ButtonProps {
	children: React.ReactNode;
	variant?: "primary" | "secondary" | "ghost";
	className?: string;
}

export const Button = ({
	children,
	className,
	variant = "primary",
}: ButtonProps) => {
	let variantClasses = "";
	switch (variant) {
		case "primary":
			variantClasses =
				"bg-primary text-primary-foreground hover:bg-primary/90";
			break;
		case "secondary":
			variantClasses =
				"bg-surface-2 text-foreground border border-border hover:bg-muted";
			break;
		case "ghost":
			variantClasses =
				"bg-transparent text-foreground hover:bg-surface-2";
			break;
	}

	return (
		<button
			type={"button"}
			className={`inline-flex items-center justify-center rounded-md font-medium transition-colors ${variantClasses} ${className}`}>
			{children}
		</button>
	);
};
