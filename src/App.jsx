import { useState } from 'react'
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

import { Trash } from "lucide-react";
import { generateResponse } from "./constants";
import Answer from './components/Answers';

function App() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recentHistory, setRecentHistory] = useState(JSON.parse(localStorage.getItem('history')));



  const askQuestion = async () => {
    // console.log(question)
    if (localStorage.getItem('history')) {
      let history = JSON.parse(localStorage.getItem('history'));
      history = [question, ...history]
      localStorage.setItem('history', JSON.stringify(history))
      setRecentHistory(history)
    }
    else {
      localStorage.setItem('history', JSON.stringify([question]))
      setRecentHistory([question])
    }
    console.log(recentHistory)


    if (!question.trim()) return;

    try {

      setLoading(true);

      const result = await generateResponse(question);

      const resultArray = result.split("* ").filter(item => item.trim() !== "");


      setAnswer([...answer, { type: 'q', text: question }, { type: 'a', text: resultArray }]);
      // console.log(resultArray);
      // console.log(setAnswer);
      console.log(answer);


    } catch (error) {
      setAnswer("Something went wrong!");

    } finally {

      setLoading(false);

    }
  };


  return (

    <div className='bg-gray-900 h-screen text-white grid grid-cols-5 text-center '>
      <div className='col-span-1 bg-zinc-800 p-4 '>
        <div className='flex justify-items-center '>
        <h1>Recent Searches</h1>
        <button><Trash /></button>
        </div>
        <div className='text-left mt-5'>
          <ul>
            {
              recentHistory && recentHistory.map((item) => (
                <li>
                  {item}
                </li>
              ))

            }
          </ul>
        </div>
      </div>
      <div className='col-span-4 m-5'>
        <div className='container h-140 overflow-auto ,'>
          <div className='text-zinc-300 ml-5'>
            <ul>
              {

                answer.map((item, index) => (
                  <div key={index + Math.random()} className={item.type == 'q' ? 'flex justify-end' : ''}>
                    {
                      item.type == 'q' ?
                        <li key={index + Math.random()} className='text-right p-1 border-8 bg-zinc-700 border-zinc-700 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl w-fit'><Answer ans={item.text} index={index} totalResult={1} type={item.type} /></li> :
                        item.text.map((ansItem, ansIndex) => (
                          <li key={ansIndex + Math.random()} className='text-left p-2 '><Answer ans={ansItem} index={ansIndex} totalResult={item.length} type={item.type} /></li>
                        )
                        )
                    }
                  </div>

                ))

              }

            </ul>
            {/* <ul>
              {
                answer ?
                  answer.map((item, index) => (
                    <li key={index+Math.random()} className='text-left '><Answer ans={item} index={index} totalResult={answer.length} /></li>
                  ))
                  : <h1 className='text-4xl text-fuchsia-700'>Hello User, Ask me Anything</h1>
              }
            </ul> */}
          </div>
        </div>
        <div className='bg-zinc-800 w-1/2 text-white m-auto rounded-4xl mt-10 border border-zinc-700 flex justify-between p-4'>
          <input type="text" placeholder='Ask me anything' className='h-full w-full outline-none' value={question} onChange={(event) => setQuestion(event.target.value)} />
          <button onClick={askQuestion} disabled={loading}>{loading ? "Generating..." : "Ask"}</button>
        </div>
      </div>
    </div>

  )
}

export default App
