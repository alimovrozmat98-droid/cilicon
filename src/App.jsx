import React from 'react'
import Header from './components/Header/Header'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Blog from './components/Blog/Blog'
import Card from './components/Card/Card'
import News from './components/News/News'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <Hero/>
      <About/>
      <Blog/>
      <Card/>
      <News/>
      <Footer/>
    </div>
  )
}

export default App