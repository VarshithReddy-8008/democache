
import Weather from './Weather';
import SmsSender from './SmsSender';
import AIChat from './AiChat';
import React from "react";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";





export default function App() 
{
   return(
   
    <>
     <h1>Heyy</h1>
       <BrowserRouter>
       <Link to="/w">get weather</Link><br/>
       <Link to="/sms">send sms</Link><br/>
       <Link to="/ai">ask ai</Link>
        <hr />          
          <Routes>
             <Route path="/w" element={<Weather/>} />
             <Route path="/sms" element={<SmsSender />} />
             <Route path="/ai" element={<AIChat />} />
          </Routes>
       </BrowserRouter> 
    </>
   )
}
