type AnimeBadgeProps = {
    text: string;
};

export default function AnimeBadge({ text }: AnimeBadgeProps) {
    return (
        <span className="w-fit rounded-md border border-line bg-surface px-2 py-0.5 text-xs font-semibold leading-tight">
            {text}
        </span>
    );
}
