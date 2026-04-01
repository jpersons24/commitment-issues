import React from "react";
import Link from "next/link";

export interface NavLinkProps {
	href: string;
	children: React.ReactNode;
	isActive?: boolean;
	className?: string;
}

export const NavLink = ({ href, children, isActive, className }: NavLinkProps) => {
	return (
		<Link
			className={`text-sm font-medium transition-colors ${isActive ? "text-foreground" : ""} ${className}`}
			aria-current={isActive ? "page" : undefined}
			href={href}>
			{children}
		</Link>
	);
};
