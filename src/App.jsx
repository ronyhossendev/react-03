import './App.css'
import Container from './components/Container'
import Flex from './components/Flex'
import { Airplay } from 'lucide-react';
import { Annoyed } from 'lucide-react';
import { BellRing } from 'lucide-react';
import { ArrowBigDown } from 'lucide-react';
import { Bluetooth } from 'lucide-react';
import { BellElectric } from 'lucide-react'
function App() {
  

  return (
    <>
    
    <Container>
      <Flex className="justify-between">
      <div className='w-60 h-60 bg-amber-400'>
        <Airplay className='my-5 text-white size-15'/>
        <ArrowBigDown className='my-5 text-white size-15'/>
         <BellElectric className='my-5 text-white size-15'/>
      </div>
      <div className='w-60 h-60 bg-teal-400'>
        <Annoyed className='my-5 text-white size-15'/>
        <BellRing className='my-5 text-white size-15'/>
        <Bluetooth className='my-5 text-white size-15'/>
      </div>
    </Flex>
    </Container>
    </>
  )
}

export default App
