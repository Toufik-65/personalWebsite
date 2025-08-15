import { Link } from "react-router-dom";
import type { BlogDataType } from "../../types";

interface BlogPostsListProps {
  posts: BlogDataType[];
  isEmpty: boolean;
  onClearFilters: () => void;
  resetFunction: () => void;
}

const BlogPostList = ({
  posts,
  isEmpty,
  onClearFilters,
  resetFunction,
}: BlogPostsListProps) => {
  if (isEmpty) {
    return (
      <div className="blog-posts">
        <div className="single-blog-post">
          <div className="post-content text-center">
            <h3>No posts found</h3>
            <p>Try adjusting your search criteria or filters.</p>
            <button className="btn btn-primary mt-3" onClick={onClearFilters}>
              Clear Filters
            </button>
          </div>
        </div>
      </div>
    );
  }
  const basePath = import.meta.env.VITE_APP_BASE_PATH;

  return (
    <div className="blog-posts">
      {posts.map((post) => (
        <div className="single-blog-post" key={post.id}>
          <div
            className="post-featured-thumb"
            style={
              {
                "--post-image-url": `url('${basePath}${post.image}')`,
              } as React.CSSProperties
            }
          />
          <div className="post-content">
            <div className="post-meta">
              <span>
                <i className="far fa-user"></i>
                {post.author}
              </span>
              <span>
                <i className="fal fa-comments"></i>Comments (
                {post.comments.toString().padStart(2, "0")})
              </span>
              <span>
                <i className="fal fa-clock"></i>
                {post.readTime}
              </span>
            </div>
            <h3>
              <Link
                to={`/blog/${post.slug}`}
                role="button"
                onClick={resetFunction}
              >
                {post.title}
              </Link>
            </h3>
            <p>{post.content}</p>
            <div className="d-flex justify-content-between align-items-center mt-3">
              <Link
                to={`/blog/${post.slug}`}
                role="button"
                onClick={resetFunction}
                className="theme-btn mt-4"
              >
                READ DETAILS <i className="far fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BlogPostList;
