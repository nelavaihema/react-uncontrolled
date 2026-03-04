import { useRef } from "react";

function App() {


  const nameRef = useRef<HTMLInputElement>(null);
  const ratingRef = useRef<HTMLSelectElement>(null);
  const commentRef = useRef<HTMLTextAreaElement>(null);


  const handleSubmit = (e: any) => {
    e.preventDefault();
    const feedback = {
      name: nameRef.current?.value,
      rating: ratingRef.current?.value,
      commetns: commentRef.current?.value

    }
    console.log(feedback)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>

        {/* name field */}
        <input
          type="text"
          ref={nameRef}
          placeholder="Enter the name"

        />

        <br></br>

        {/* rating */}
        <select
          name="rating"
          ref={ratingRef}


        >

          <option value="">Select Rating</option>
          <option value="1"> 1 - Poor</option>
          <option value="2"> 2 - Average</option>
          <option value="3"> 3 - Good</option>
          <option value="4"> 4 - Very Good</option>
          <option value="5"> 5 - Excellent</option>
        </select>
        <br></br>

        {/* comments */}

        <textarea
          ref={commentRef}

          placeholder="Enter the comments"

        />

        <button type="submit">Submit feedback</button>

      </form>

    </>
  )

}

export default App




