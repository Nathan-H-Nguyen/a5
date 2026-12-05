type AnimePillProps = {
    text: string;
};

export default function AnimePill({ text }: AnimePillProps) {
    return (
        <span className="w-fit rounded-xl border border-line bg-surface px-2.5 py-1 text-xs font-semibold leading-tight text-accent">
            {text}
        </span>
    );
}
