export async function ApigetExamsDetails({id}:{id:string}){
              const response = await fetch(`/api/getExamDetails/${id}`)
          if(!response.ok){
             throw new Error("faild")
          }
          return await response.json()
      }
      

