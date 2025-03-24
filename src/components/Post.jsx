import { Link } from "react-router-dom";
import styles from "./Post.module.css";

//function Post({author, body}) {
function Post(props) {
  return (
    <li className={styles.post}>
      <Link to={`/view-post/${props.id}`}>
        <p className={styles.author}>{props.author}</p>
        <p className={styles.text}>{props.body}</p>
      </Link>
    </li>
  );
}

export default Post;
