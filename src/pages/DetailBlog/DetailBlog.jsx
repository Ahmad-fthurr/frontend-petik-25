import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

const DetailBlog = () => {
  const [post, setPost] = useState("");
  const [comments, setComments] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postsResponse = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
        );
        const commenResponse = await axios.get(
          "https://jsonplaceholder.typicode.com/comments",
        );

        setPost(postsResponse.data);

        setComments(commenResponse.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [id]);
  return (
    <div>
      <h1>Detail log</h1>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <hr />
      <h4 style={{ marginLeft: "5px" }}>Komentar</h4>
      {comments
        .filter((comment) => comment.postId === Number(id))
        .map((comment) => (
          <div
            key={comment.id}
            style={{ border: "1px solid grey", margin: "6px", padding: "6px" }}
          >
            <p>
              <b>{comment.name}</b>
            </p>
            <p>
              <b>{comment.email}</b>
            </p>
            <p>
              <b>{comment.body}</b>
            </p>
          </div>
        ))}
      <Footer />
    </div>
  );
};

export default DetailBlog;
