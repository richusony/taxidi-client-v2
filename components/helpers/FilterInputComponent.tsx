export default function FilterInputComponent({ displayName, value, defaultValue }: { displayName: string, value: string, defaultValue: boolean }) {

    return <div className="flex items-center gap-x-2">
        <input type="checkbox" value={value} defaultChecked={defaultValue} />
        <span className="">{displayName}</span>
    </div>
}