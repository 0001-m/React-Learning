import { useEffect, useState } from "react";
// import { PostComponent } from "./Post";

function App() {
  const [currTab, setCurrTab] = useState(1);
  const [tabData, setTabData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(function(){
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/todos/" + currTab)
    .then(async res => {
      const json = await res.json();
      setTabData(json);
      setLoading(false);
    })


  }, [currTab])

  return (
    <div>
      <button
        onClick={function () {
          setCurrTab(1);
        }}
        style={{ color: currTab == 1 ? "red" : "black" }}
      >
        To Do 1
      </button>
      <button
        onClick={function () {
          setCurrTab(2);
        }}
        style={{ color: currTab == 2 ? "red" : "black" }}
      >
        To Do 2
      </button>
      <button
        onClick={function () {
          setCurrTab(3);
        }}
        style={{ color: currTab == 3 ? "red" : "black" }}
      >
        To Do 3
      </button>
      <button
        onClick={function () {
          setCurrTab(4);
        }}
        style={{ color: currTab == 4 ? "red" : "black" }}
      >
        To Do 4
      </button>

      <br />

        {loading ? "Loading..." : tabData.title}


    </div>
  );
}

export default App;

/*{ <div style={{ display: "flex", justifyContent: "center" }}>

      </div> }*/

// const style = {
//   width: 200,
//   backgroundColor: "white",
//   borderRadius: 10,
//   borderColor: "black",
//   borderWidth: 1,
//   padding: 20,
// };

// function PostComponent({ name, subtitle, time, image, description }) {
//   return (
//     <div style={style}>
//       <div style={{ display: "flex" }}>
//         <img src={image} style={{ width: 30, height: 30, borderRadius: 20 }} />

//         <div style={{ fontSize: 10, marginLeft: 10 }}>
//           <b>{name}</b>
//           <div>{subtitle}</div>
//           {time !== undefined && <div style={{ display: "flex" }}>   //conditionally rendering the div
//             <div>{time}</div>
//             <img src="https://img.freepik.com/free-vector/time-clock-watch-isolated-icon_24877-83640.jpg?semt=ais_hybrid&w=740&q=80" style={{width:20, height:20}}/>
//           </div>}
//         </div>
//       </div>
//       <div style={{ fontSize: 12 }}> {description} </div>
//     </div>
//   );
// }

// const ToggleMessage = () => {
//   const[isVisible, setIsVisible] = useState(false);

//   return(
//     <div>
//       <button onClick={() => setIsVisible(!isVisible)}>
//         Toggle Message
//       </button>
//       {isVisible && <p> This message is conditionally rendered! </p> }
//     </div>
//   )
// }

// const [posts, setPosts] = useState([]);
// const postComponents = posts.map((post) => (
//   <PostComponent
//     name={post.name}
//     subtitle={post.subtitle}
//     time={post.time}
//     image={post.image}
//     description={post.description}
//   />
// ));

// function addPost() {
//   setPosts([
//     ...posts,
//     {
//       name: "mayur",
//       subtitle: "10000 followers",
//       time: "2m ago",
//       image:
//         "https://imgs.search.brave.com/RrkhMbNH4ugq_NejVZifNrcn1HkeXf11ytYYjGFiW0k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMud2l4c3RhdGlj/LmNvbS9tZWRpYS83/ZTUyMWNfZGVjODlm/ZDg4ODJmNDNlNzg0/ODNhMzc0YjgyZjBm/OTZ-bXYyLmpwZy92/MS9maWxsL3dfNDY1/LGhfNDY1LGFsX2Ms/cV84MCxlbmNfYXZp/ZixxdWFsaXR5X2F1/dG8vRnJhbWUlMjAy/MTQ3MjM5MjMzLmpw/Zw",
//       description: "hi this is mayur, hello all welcome blah blah"
//     },
//   ]);
// }

// const [count, setCount] = useState(0);

// function increaseCount(){

//   // setCount(function(currValue){
//   //   return currValue + 1;
//   // })
//   setCount(c => c + 1);       //better way to write it via an arrow function
// }

// useEffect(function(){
//   console.log("mounted")
//   setInterval(increaseCount, 1000);
// },[])
// useEffect(function(){
//   console.log("count updated to " + count);
// },[count])
