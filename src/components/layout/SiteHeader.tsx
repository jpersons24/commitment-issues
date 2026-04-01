"use client";

import { usePathname } from "next/navigation";
import { Container, NavLink } from "../ui";

export const SiteHeader = () => {
	const pathname = usePathname();

	return (
		<div className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
			<Container className="flex justify-between items-center h-16">
				<nav className="flex gap-2 md:gap-4">
					<NavLink
						href="/"
						isActive={pathname === "/"}
						className="p-1 rounded-md">
						Home
					</NavLink>
					<NavLink
						href="/experience"
						isActive={pathname === "/experience"}
						className="p-1 rounded-md">
						Experience
					</NavLink>
					<NavLink
						href="/projects"
						isActive={pathname === "/projects"}
						className="p-1 rounded-md">
						Projects
					</NavLink>
					<NavLink
						href="/blog"
						isActive={pathname === "/blog"}
						className="p-1 rounded-md">
						Blog
					</NavLink>
				</nav>
				<span className="font-bold text-lg">
					One Site to Rule Them All
				</span>
			</Container>
		</div>
	);
};
