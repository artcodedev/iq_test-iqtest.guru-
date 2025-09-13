


import { Routes, Route } from 'react-router-dom';
import './App.css'

import Index from './Pages/Index.page'
import Terms from './Pages/Terms.page';
import Policy from './Pages/Policy.page';
import Cookie from './Pages/Cookie.page';
import Login from './Pages/Login.page';
import Start from './Pages/Start.page';
import Quiz from './Pages/Quiz.page';
import Analyzing from './Pages/Analyzing.page';
import Email from './Pages/Email.page';
import Checkout from './Pages/Checkout.page';
import Report from './Pages/Report.page';
import Inroduction from './Pages/Introduction.page';
import Congratulations from './Pages/Main.page';
import Games from './Pages/Games.page';
import Game from './Pages/Game.page';
import LoginAdmin from './Pages/LoginAdmin.page';
import Puzzles from './Pages/Puzzles.page';
import Payment from './Pages/Payment.page';

const App = () => {

  return (

    <>
      <Routes>

        <Route path="/" element={<Index />} />

        <Route path="/terms" element={<Terms />} />

        <Route path="/policy" element={<Policy />} />

        <Route path="/cookies" element={<Cookie />} />

        <Route path="/login" element={<Login />} />

        <Route path="/start" element={<Start />} />

        <Route path="/quiz" element={<Quiz />} />

        <Route path="/analyzing" element={<Analyzing />} />

        <Route path="/email" element={<Email />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/report" element={<Report />} />

        <Route path="/introduction" element={<Inroduction />} />

        <Route path="/main" element={<Congratulations />} />

        <Route path="/games" element={<Games />} />

        <Route path="/game/:game" element={<Game />} />

        <Route path="/admin" element={<LoginAdmin />} />

        <Route path="/puzzles" element={<Puzzles />} />

        <Route path="/payment" element={<Payment />} />



      </Routes>

    </>
  )
}

export default App
