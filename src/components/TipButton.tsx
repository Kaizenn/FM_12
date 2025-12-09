export default function TipButton({
  tipPercentageAmount,
  onSelectTipPercentage,
  isCustomTip = false,
  isActive = false,
  value,
}: {
  tipPercentageAmount?: number
  onSelectTipPercentage?: (value: number) => void
  isCustomTip?: boolean
  isActive?: boolean
  value?: number
}) {
  return (
    <>
      {isCustomTip ? (
        <input
          type="number"
          className="focus:bg-grey-200 bg-grey-50 text-preset3 text-grey-600 w-full rounded-sm border-2 border-none p-2 text-center focus:outline-none"
          placeholder="Custom"
          min="0"
          value={value}
          onChange={(e) => {
            const value = parseFloat(e.target.value)
            onSelectTipPercentage?.(isNaN(value) ? 0 : Math.abs(value))
          }}
        />
      ) : (
        <button
          className={`text-preset3 rounded-md p-3 text-white focus:outline-none ${isActive ? 'bg-green-200' : 'bg-green-900 hover:bg-green-400'}`}
          onClick={() => {
            onSelectTipPercentage?.(isNaN(tipPercentageAmount!) ? 0 : tipPercentageAmount!)
          }}
        >
          {tipPercentageAmount}%
        </button>
      )}
    </>
  )
}
