import React from "react";

export interface PageHeaderProps {
	title: string;
	description?: string;
	actions?: React.ReactNode;
	className?: string;
}

export const PageHeader = ({
	title,
	description,
	actions,
	className,
}: PageHeaderProps) => {
	return (
		<div className={`flex items-start justify-between gap-4 ${className}`}>
			<h1 className={"text-2xl font-bold"}>{title}</h1>
			{description && <p>{description}</p>}
			{actions && <div>{actions}</div>}
		</div>
	);
};
