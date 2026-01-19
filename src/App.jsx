import "./App.css";
import Article from "./components/Article/Article";
import posts from "./posts.json";
import Counter from "./components/Counter/Conter.jsx";
import Lifecycle from "./components/Lifecycle/Lifecycle.jsx";

function App() {
  return (
    <>
      <Article posts={posts} />
      <h3>Top Author</h3>
      <ol>
        {posts.map((post, index) => {
          // return wajib
          return <li key={index}>{post.author}</li>;
        })}
      </ol>
      <button onClick={() => alert("Hello Wolrd")}>Click Me!</button>
        
        <div style={{textAlign:"center"}}>

      <Counter/>
        </div>
        
        <Lifecycle/>
    </>
  );
}

export default App;
