export async function GetallExams(page: number, limit: number){
              const response = await fetch(`/api/getallexam?page=${page}&limit=${limit}`)
          if(!response.ok){
             throw new Error("faild")
          }
          return await response.json()
      }
      

