import { Link } from 'react-router-dom';



const Bloglist = ({ blogs }) => {
  return (
    <div className="blog-list">
      {blogs.map(blog => (
        <div className="blog-preview" key={blog.id} >
          <Link to={`/blogs/${blog.id}`} >
            <h2> First Name:{ blog.First }</h2>
             <h2> Last Name : { blog.Last }</h2>
              <h2>comment{ blog.comment }</h2>
            <p>PHONE: { blog.Phone }</p>
          </Link>
        </div>
      ))}
    </div>
  );
}
 
export default Bloglist;