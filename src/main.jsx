import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
// import Card from './components/card.jsx'
import Layout from './components/layout.jsx'
import OrderedList from './components/fruits.jsx'
import {UnorderedList} from './components/fruits.jsx'
import CounterApp from './classcomponents/counterApp.jsx'
let arr=["grapes","bananas","mango","oranges","apples"]

createRoot(document.getElementById('root')).render(
  <>
    {/* <App /> */}
    {/* {Card("zomato")} */}
    <OrderedList fruits={arr}/>
    <UnorderedList fruits={arr}/>
    <CounterApp/>
    <Layout />
  </>,
)
