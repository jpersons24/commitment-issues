import React from "react";

export interface BadgeProps {
	children: React.ReactNode;
	className?: string;
	variant?: "subtle" | "primary" | "secondary";
}

export const Badge = ({ children, className, variant = "subtle" }: BadgeProps) => {
	let variantClasses = "";
	switch (variant) {
		case "primary":
			variantClasses = "bg-primary text-primary-foreground";
			break;
		case "secondary":
			variantClasses = "border border-border bg-surface text-foreground";
			break;
		case "subtle":
			variantClasses = "bg-surface-2 text-muted-foreground";
			break;
	}

	return (
		<span
			className={`inline-flex items-center rounded-full text-xs font-medium ${variantClasses} ${className}`}>
			{children}
		</span>
	);
};
