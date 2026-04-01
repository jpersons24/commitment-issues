import React from "react";
import Link from "next/link";

export interface NavLinkProps {
	href: string;
	children: React.ReactNode;
	isActive?: boolean;
	className?: string;
}

export const NavLink = ({
	href,
	children,
	isActive,
	className,
}: NavLinkProps) => {
	return (
		<Link
			className={`text-sm font-medium transition-colors no-underline hover:no-underline hover:text-foreground hover:bg-surface-2 active:bg-surface-2/80 ${isActive ? "text-foreground bg-surface-2" : "text-muted-foreground"} ${className}`}
			aria-current={isActive ? "page" : undefined}
			href={href}>
			{children}
		</Link>
	);
};
