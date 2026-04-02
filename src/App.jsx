
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './Components/DaisyNav/DaisyNav'
import Navbar from './Components/DaisyNav/Navbar/Navbar'
import PricingOptions from './Components/PricingOptions/PricingOptions'
import ResultsChart from './Components/ResultsChart/ResultsChart'

const pricingPromise=fetch('pricingData.json').then(res=>res.json());

function App() {


  return (
    <>


    <Navbar></Navbar>
    <main>
      <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
        <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
      </Suspense>
    </main>
    <ResultsChart></ResultsChart>
     
    </>
  )
}

export default App
