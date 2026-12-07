import { useState } from 'react'
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

import { Trash } from "lucide-react";
import { generateResponse } from "./constants";
import Answer from './components/Answers';

function App() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);



  const askQuestion = async () => {
    // console.log(question)
    if (!question.trim()) return;

    try {

      setLoading(true);

      const result = await generateResponse(question);

      const resultArray = result.split("* ").filter(item => item.trim() !== "");


      setAnswer(resultArray);
      // console.log(resultArray);
      console.log(setAnswer);


    } catch (error) {
      setAnswer("Something went wrong!");

    } finally {

      setLoading(false);

    }
  };


  return (

    <div className='bg-gray-900 h-screen text-white grid grid-cols-5 text-center '>
      <div className='col-span-1 bg-zinc-800 p-4 '>
        <h1>Recent Searches</h1>
        <button><Trash /></button>
      </div>
      <div className='col-span-4 m-5'>
        <div className='container h-140 overflow-auto'>
          <div className='text-zinc-300 ml-5'>
            <ul>
              {
                answer ?
                  answer.map((item, index) => (
                    <li key={index} className='text-left '><Answer ans={item} index={index} totalResult={answer.length} /></li>
                  ))
                  : <h1 className='text-4xl text-fuchsia-700'>Hello User, Ask me Anything</h1>
              }
            </ul>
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
