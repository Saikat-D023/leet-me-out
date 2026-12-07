import type { ReactNode } from "react";

export function PageHeader({
    eyebrow,
    title,
    description,
    children,
}: {
    eyebrow: string;
    title: ReactNode;
    description?: ReactNode;
    children?: ReactNode;
}) {
    return (
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
                <p className="text-sm font-semibold tracking-wide text-amber-600 uppercase dark:text-amber-400">{eyebrow}</p>
                <h1 className="mt-2 bg-linear-to-b from-neutral-950 to-neutral-600 bg-clip-text pb-1 text-3xl leading-tight font-bold tracking-tighter text-balance text-transparent md:text-5xl dark:from-white dark:to-neutral-400">
                    {title}
                </h1>
                {description && <p className="mt-3 text-neutral-600 dark:text-neutral-400">{description}</p>}
            </div>
            {children && <div className="flex shrink-0 flex-wrap gap-2">{children}</div>}
        </div>
    );
}
