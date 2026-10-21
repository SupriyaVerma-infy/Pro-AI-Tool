import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { URL } from './constants'

function App() {

  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false)

  // const payLoad={
  //   "contents": [
  //     {
  //       "parts": [
  //         {
  //           "text": "Explain how AI works in a few words"
  //         }
  //       ]
  //     }
  //   ]
  // }

  const askQuestion=async()=>{
    if (!question.trim() || loading) return;

  setLoading(true);

  try {
    const payload = {
      contents: [
        {
          parts: [{ text: question }],
        },
      ],
    };

    // let response = await fetch(URL,{
    //   method: "POST",
    //   body:JSON.stringify(payLoad)
    // })
    // response= await response.json();  
    //  console.log(response.candidates[0].content.parts[0].text);
    const response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

     if (!response.ok) {
      throw new Error(
        data.error?.message || `HTTP ${response.status}`
      );
    }
//      setResult(response.candidates[0].content.parts[0].text)
//      setQuestion("")
//   }
// };
      const answer =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("") || "No answer received";

    console.log("AI Answer:", answer);
  } catch (error) {
    console.error("Gemini API error:", error.message);
  } finally {
    setLoading(false);
  }
};


  return (
    
    <div className='bg-gray-900 h-screen text-white grid grid-cols-5 text-center '>
      <div className='col-span-1 bg-zinc-800 h-screen p-4 '>
       <h1>Recent Searches</h1>
      </div>
      <div className='col-span-4 m-5'>
      <div className='container h-140'>
        { 
          result?<p>{setResult}</p>:<h1 className='text-4xl text-fuchsia-700'>Hello User, Ask me Anything</h1>
        }
      
      </div>
      <div className='bg-zinc-800 w-1/2 text-white m-auto rounded-4xl  border border-zinc-700 flex justify-between p-4'>
       <input type="text" placeholder='Ask me anything' className='h-full w-full outline-none' value={question} onChange={(event)=> setQuestion(event.target.value)} />
       <button onClick={askQuestion} disabled={loading}>{loading ? "Generating..." : "Ask"}</button>
      </div>
      </div>
    </div>
    
  )
}

export default App
