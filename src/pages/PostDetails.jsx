import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      let res = await fetch(`https://navigatorproject-c37e8-default-rtdb.firebaseio.com/posts/${id}.json`);
      let data = await res.json();
      setPost(data);
    }
    fetchPost();
  }, [id]);

  if (!post) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      {post.tags && (
        <div>
          <strong>Tags: </strong>
          {post.tags.map((tag, index) => (
            <span key={index} style={{ marginRight: "8px", color: "blue" }}>
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
