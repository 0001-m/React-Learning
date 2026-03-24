import { useEffect, useState } from "react";
import "./App.css";


export default function App(){
  const[count, setCount] = useState(0);
  const[count2, setCount2] = useState(0);

  function increase(){
    setCount(c => c + 1);
  }
  function decrease(){
    setCount2(c => c - 1);
  }

  return(
    <div>
      <Counter2 count={count} count2={count2}/>
      <button onClick={increase}>Increase Count</button>
      <button onClick={decrease}>Decrease Count</button>

    </div>
  );
}

function Counter2(props){
  useEffect(function(){
    console.log("mounted!");

    return function(){
      console.log("unmounted");
    }
  },[]);

  useEffect(function(){
    console.log("count has changed!");

    return function(){
      console.log("clean up inside second one!");
    }
  },[props.count]);

  return (
    <div>
      Counter {props.count}
      Counter {props.count2}
    </div>
  );

}











































// function App() {
  // const [counterVisible, setCounterVisible] = useState(true);

  // useEffect(function(){
  //   setInterval(function(){
  //       setCounterVisible(c => !c);
  //   },5000)
  // }, [])

  // return (
  //   <div>
  //     <h1>Hi there</h1>

  //     {counterVisible && <Counter /> }
      

  //   </div>
  // );
// }


// function Counter() {
//   const [count, setCount] = useState(0);

//   function increaseCount() {
//     console.log("counter");
//     setCount(count + 1);
//   }

//   useEffect(function () {
//     console.log("mount")
//     let clock = setInterval(function () {
//       console.log("from inside the interval");
//       setCount((count) => count + 1);
//     }, 1000);

//     return function(){
//       console.log("unmount");
//       clearInterval(clock);
//     }
    
//   }, []);

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={increaseCount}>increase</button>
//     </div>
//   );
// }


