import React from "react";

export interface SectionProps {
	children: React.ReactNode;
	className?: string;
	as?: React.ElementType;
}

export const Section = ({
	children,
	className,
	as: Component = "section",
}: SectionProps) => {
	return (
		<Component className={`py-12 md:py-16 lg:py-20 ${className}`}>
			{children}
		</Component>
	);
};
