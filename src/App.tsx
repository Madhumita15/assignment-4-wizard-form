
import FormProvider from './context/FormProvider'
import './App.css'
import MultistepForm from './components/MultistepForm'

function App() {


  return (
    <>
    <FormProvider>
    <MultistepForm />
    </FormProvider>
      
    </>
  )
}

export default App
