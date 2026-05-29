export default function Cell({
    value,
    onClick,
}) {
    return (
        <button
            onClick={onClick}
            className="
        w-8
        h-8
        border
        border-gray-400
        flex
        items-center
        justify-center
        text-sm
      "
        >
            {value}
        </button>
    );
}