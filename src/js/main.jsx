import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';

let counter = 0;
setInterval(function () {
  const four = Math.floor(counter / 1000);
  const three = Math.floor(counter / 100);
  const two = Math.floor(counter / 10);
  const one = Math.floor(counter / 1);
  console.log(four, three, two, one);

  counter++;

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <Home digitOne={one} digitTwo={two} digitThree={three} digitFour={four} />
    </React.StrictMode>,
  )

}, 1000);
