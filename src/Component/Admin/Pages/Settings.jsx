import React, { useCallback } from 'react'
import { useMemo } from 'react'

export default function Settings() {
  // let [data,setData] = useState[1];

  // let result= useMemo(()=>{
  //  return data*2
  // },[data]);
  // console.log(result)

  let handleClick = useCallback(()=>{
    console.log("I am handle click")
  })
  return (
    <div>
        <button onClick={handleClick}>click</button>
    </div>
  )
}
