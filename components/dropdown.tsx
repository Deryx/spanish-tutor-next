type Category = { categoryId: number; categoryText: string };
type Tense = { tenseId: number; tenseText: string };
type Verb = { verbId: number; infinitive: string, translation: string, pronunciation: string };

type OptionMap = {
    category: Category[];
    tense: Tense[];
    verb: Verb[];
};

type OptionType = keyof OptionMap;

type DropdownProps<K extends OptionType> = {
    id?: string;
    type: K;
    label?: string;
    options: OptionMap[K];
    firstOption?: string;
    value: number;
    onChange: (value: number) => void;
};

const Dropdown = <K extends OptionType>({
    id,
    type,
    label,
    options,
    firstOption,
    value,
    onChange,
}: DropdownProps<K>) => {
    const idKey = `${type}Id`;
    const textKey = `${type}Text`;
    const items = options as unknown as Record<string, string | number>[];

    return (
        <label
            className="mb-2 w-full text-[0.85rem] md:text-[1.1rem] lg:text-[1.1rem] flex flex-col text-[#17324D] font-bold"
        >
            {label ? label : null}
            <select
                id={id}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="p-2 text-[#17324D] bg-[#FFFDF7] text-[0.75rem] md:text-[1.1rem] lg:text-[1.1rem] border-[0.5px] border-gray-300 rounded-[6px] font-semibold"
            >
                {firstOption && <option value={0} disabled>{firstOption}</option>}
                {items.map((item) => (
                    <option
                        key={item[idKey]}
                        value={item[idKey]}
                    >
                        {type === 'verb' ? item.infinitive : item[textKey]}
                    </option>
                ))}
            </select>
        </label>
    );
};

export default Dropdown;