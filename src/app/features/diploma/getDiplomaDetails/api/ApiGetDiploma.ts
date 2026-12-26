export async function ApigetDiplomaDetails({id}:{id:string}){
              const response = await fetch(`/api/getDiplomaDetails/${id}`)
          if(!response.ok){
             throw new Error("faild")
          }
          return await response.json()
      }
      

