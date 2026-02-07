
import './App.css'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import SekolahIslamTerpadu from './components/SekolahIslamTerpadu/Sekolah'

function App() {
  return (
    <>
     <Header/>
     
     <SekolahIslamTerpadu  nama= "Yati" kelas = "12" Jurusan =  "Farmasi"  Gender = "P"/>
     <SekolahIslamTerpadu  nama= "Robi" kelas = "11" Jurusan =  "Teknik Mesin"  Gender = "L"/>
     <SekolahIslamTerpadu  nama= "Reni" kelas = "10" Jurusan =  "TKJ"  Gender = "P"/>

 
          <Footer nama = "Ahmad"/>
    </>
  )
}

export default App
