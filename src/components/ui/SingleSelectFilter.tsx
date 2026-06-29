import React, { useState, useRef, useEffect } from "react";

interface Option {
    label: string;
    value: string;
}

interface SingleSelectFilterProps {
    options: Option[];
    placeholder?: string;
    selected: string | null;
    isSearch?: boolean;
    onChange: (value: string | null) => void;
}

const SingleSelectFilter: React.FC<SingleSelectFilterProps> = ({
    options,
    placeholder = "Select",
    selected,
    isSearch = false,
    onChange,
}) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");

    const ref = useRef<HTMLDivElement>(null);

    // Close on click outside
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("click", handler);
        return () => document.removeEventListener("click", handler);
    }, []);

    const handleSelect = (value: string) => {
        onChange(value);
        setOpen(false);
    };

    const filteredOptions = options.filter((o) =>
        o.label.toLowerCase().includes(search.toLowerCase())
    );

    let displayText = placeholder;
    if (selected) {
        const selectedOption = options.find((o) => o.value === selected);
        if (selectedOption) displayText = selectedOption.label;
    }

    return (
        <div className="relative min-w-52 bg-white w-full" ref={ref}>
            <button
                type="button"
                className="w-full border rounded-md px-3 py-2 text-left flex justify-between"
                onClick={() => setOpen((prev) => !prev)}
            >
                <span className={!selected ? "text-gray-400" : ""}>{displayText}</span>
                <span>▾</span>
            </button>
            {open && (
                <div className="absolute z-20 mt-1 w-full bg-white border rounded-md shadow-lg overflow-hidden">
                    {isSearch && <div className="p-2 border-b">
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search..."
                            className="w-full border px-2 py-1 rounded focus:ring-[var(--color-primary)] focus:ring-offset-0"
                        />
                    </div>}

                    <div className="max-h-48 overflow-auto">
                        {filteredOptions.length === 0 ? (
                            <div className="px-3 py-2 text-gray-500">No results</div>
                        ) : (
                            filteredOptions.map((option) => (
                                <div
                                    key={option.value}
                                    className={`px-3 py-2 cursor-pointer hover:bg-gray-100 ${option.value === selected ? "bg-gray-100 font-medium" : ""
                                        }`}
                                    onClick={() => handleSelect(option.value)}
                                >
                                    {option.label}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SingleSelectFilter;
