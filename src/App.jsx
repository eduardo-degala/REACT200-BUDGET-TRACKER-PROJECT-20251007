//App.jsx
import { AppProvider } from './context/AppContext'        //from AppContext.jsx
import ExpenseEntries from './components/ExpenseEntries'  //from index.js
import IncomeEntries from './components/IncomeEntries'    //from index.js
import Summary from './components/Summary'                //from index.js

function App() {
  return (
    <>
      <AppProvider>
        <div className="min-h-screen bg-gray-100 flex flex-col items-center">
          <h1 className="text-4xl font-bold my-6">Budget Tracker</h1>
          <div className="flex flex-wrap justify-center gap-6 w-full max-w-5xl">
            <IncomeEntries />
            <ExpenseEntries />
          </div>
          <Summary />
        </div>
      </AppProvider>
    </>
  )
}

export default App
