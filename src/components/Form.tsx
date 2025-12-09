export default function Form({
  onChangeInputValue,
  icon,
  value,
}: {
  onChangeInputValue?: (value: number) => void
  icon: string
  value?: number
}) {
  return (
    <div className="relative">
      <img
        src={icon}
        alt="icon"
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
      />
      <input
        type="number"
        className="focus:bg-grey-200 bg-grey-50 w-full rounded-sm border-2 border-none p-2 text-right text-green-900 focus:outline-none"
        placeholder="0"
        min="0"
        value={value}
        onChange={(e) => {
          const value = parseFloat(e.target.value)
          onChangeInputValue && onChangeInputValue(isNaN(value) ? 0 : Math.abs(value))
        }}
      />
    </div>
  )
}
