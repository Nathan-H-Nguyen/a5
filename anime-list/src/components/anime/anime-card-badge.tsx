type AnimeCardBadgeProps = {
    text: string;
};

export default function AnimeCardBadge({ text }: AnimeCardBadgeProps) {
    return (
        <span className="rounded-md bg-base px-2 py-0.5 text-xs font-semibold leading-tight">
            {text}
        </span>
    );
}
