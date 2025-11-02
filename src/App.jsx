
import './App.css'
import Aboutus from './Component/Aboutus'
import Category from './Component/Category'
import Footer from './Component/Footer'
import Maincon from './Component/Maincon'
import Navbar from './Component/Navbar'
import Sponcers from './Component/Sponcers'
import Steps from './Component/Steps'
import Subsceibe from './Component/Subsceibe'
import TopSelling from './Component/TopSelling'

function App() {
  return (
    <section className='app-container'>
      <Navbar></Navbar>
      <Maincon></Maincon>
      <Category></Category>
      <TopSelling></TopSelling>
      <Steps></Steps>
      <Aboutus></Aboutus>
      <Sponcers></Sponcers>
      <Subsceibe/>
     < Footer></Footer>
    </section>

  )
}

export default App
