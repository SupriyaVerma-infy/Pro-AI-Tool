import { useEffect, useState } from "react"
import { checkHeading, removeHeadingStars } from "../helper";

const Answer = ({ ans, index, totalResult }) => {

    const [heading, setHeading] = useState(false);
    const [answer, setAnswer] = useState(ans);


    useEffect(() => {
        if (checkHeading(ans)) {
            setHeading(true);
            setAnswer(removeHeadingStars(ans));
        }

    }, [])

   

    return (
        <>  {
             (index==0 && totalResult>1) ?<span className="text-2xl">{answer}</span>:
             heading ? <span className="pt-2 text-lg block text-white ">{answer}</span> :
                <span className="pl-5">{answer}</span>
        }
           
        </>
    )



}

export default Answer






// can you say good morning in different languages?