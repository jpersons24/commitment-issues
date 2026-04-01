import React from "react";

export interface CardProps {
	children: React.ReactNode;
	className?: string;
	as?: React.ElementType;
}

export const Card = ({
	children,
	className,
	as: Component = "div",
}: CardProps) => {
	return (
		<Component
			className={`rounded-xl border border-border bg-surface shadow-sm ${className}`}>
			{children}
		</Component>
	);
};
