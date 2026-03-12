import PostCard from "./components/PostCard";
import "./App.css";

function App() {

  const post = {
    username: "john_doe",
    image: "https://picsum.photos/500",
    caption: "Just a random photo from today."
  };

  return (
    <div className="container">
      <PostCard post={post} />
    </div>
  );
}

export default App;