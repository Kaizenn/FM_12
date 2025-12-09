export default function TipCard({
  tip,
  total,
  onReset,
}: {
  tip: number
  total: number
  onReset: () => void
}) {
  return (
    <div className="text-preset5 flex flex-col gap-6 rounded-2xl bg-green-900 p-6 pt-8 text-white xl:h-full xl:p-10 xl:pb-8">
      <div className="flex items-center justify-between">
        <div>
          Tip Amount <br />
          <span className="text-preset6 text-grey-400">/ person</span>
        </div>
        <div className="text-preset3 text-green-400">${tip.toFixed(2)}</div>
      </div>
      <div className="flex items-center justify-between">
        <div>
          Total <br />
          <span className="text-preset6 text-grey-400">/ person</span>
        </div>
        <div className="text-preset3 text-green-400">${total.toFixed(2)}</div>
      </div>
      <button
        className="text-preset5 mt-4 w-full rounded-md bg-green-400 p-3 font-bold text-green-900 hover:bg-green-200 focus:outline-none active:bg-green-100 xl:mt-auto"
        onClick={() => {
          onReset()
        }}
      >
        RESET
      </button>
    </div>
  )
}
