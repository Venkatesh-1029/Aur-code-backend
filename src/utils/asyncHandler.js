
const asyncHandler = (requestHandler)=>{
    return (req, res, next)=>{
        Promise.resolve(requestHandler(req, res, next))
        .catch((error=> next (error)))
    }
}

export {asyncHandler}

1. /*asyncHandler receives async function
      ↓
2. Stores it in requestHandler
      ↓
3. Returns wrapper function
      ↓
4. registerUser becomes wrapper function
      ↓
5. Express receives request
      ↓
6. Express calls

   registerUser(req,res,next)

      ↓
7. Wrapper executes

   requestHandler(req,res,next)

      ↓
8. Async function finally runs

   async (req,res)=>{}

      ↓
9. Errors caught by .catch()
*/