import Form from './Form'
import TipButton from './TipButton'
import TipCard from './TipCard'
import dollar from '/src/assets/images/icon-dollar.svg'
import person from '/src/assets/images/icon-person.svg'

import { useState } from 'react'

export default function TipCalculator() {
  const [bill, setBill] = useState(0)
  const [tipPercentage, setTipPercentage] = useState(0)
  const [numberOfPeople, setNumberOfPeople] = useState(1)

  if (numberOfPeople === 0) {
    setNumberOfPeople(1)
  }

  const tipAmount = bill * (tipPercentage / 100)
  const tipAmountPerPerson = tipAmount / numberOfPeople
  const totalPerPerson = (bill + tipAmount) / numberOfPeople

  const tipPercentageAmountList = [5, 10, 15, 25, 50]

  const handleReset = () => {
    console.log('handleReset called')
    setBill(0)
    setTipPercentage(0)
    setNumberOfPeople(1)
  }

  return (
    <div className="bg-grey-200 min-h-screen w-full transition-all md:flex md:flex-col md:items-center md:justify-center">
      <div className="flex justify-center p-15">
        <h1 className="text-preset7 text-grey-600 -mt-6 uppercase">
          Spli <br /> tter
        </h1>
      </div>

      <div className="-mt-6 rounded-t-4xl rounded-tr-4xl bg-white p-8 md:m-10 md:-mt-6 md:w-115 md:rounded-4xl md:p-16 md:pt-12 md:pb-10 xl:grid xl:w-230 xl:grid-cols-2 xl:gap-8 xl:p-8">
        <div className="mb-8 flex flex-col gap-8">
          <div>
            <p className="text-preset5 text-grey-500 pb-2">Bill</p>
            <Form onChangeInputValue={setBill} icon={dollar} value={bill} />
          </div>

          <div>
            <p className="text-preset5 text-grey-500 pb-2">Select Tip %</p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {tipPercentageAmountList?.map((tipPercentageAmount) => (
                <TipButton
                  key={tipPercentageAmount}
                  tipPercentageAmount={tipPercentageAmount}
                  isActive={tipPercentage === tipPercentageAmount}
                  onSelectTipPercentage={setTipPercentage}
                />
              ))}
              <TipButton
                onSelectTipPercentage={setTipPercentage}
                isCustomTip={true}
                value={tipPercentage}
              />
            </div>
          </div>

          <div>
            <p className="text-preset5 text-grey-500 pb-2">Number of People</p>
            <Form onChangeInputValue={setNumberOfPeople} icon={person} value={numberOfPeople} />
          </div>
        </div>
        <div>
          <TipCard tip={tipAmountPerPerson} total={totalPerPerson} onReset={handleReset} />
        </div>
      </div>
    </div>
  )
}
