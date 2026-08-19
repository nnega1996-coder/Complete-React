import React from 'react'
import useFetch from "./useFetch";
import Bloglist from './BlogList';



    const Gate =() =>{

        const { error , ispending, data: blogs} = useFetch('http://localhost:8000/blogs')
  return (
    <div>
      <h1 className='na'>Name the thinges that consites...</h1>
     {error && <div>{error}</div>} 
     {ispending && <div>Loading...</div>}
     {blogs  && <Bloglist blogs={blogs}/>}</div>

  );
    }
    export default Gate;