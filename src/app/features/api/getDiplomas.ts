export async function getDiplomas(page: number, limit: number){
              const response = await fetch(`/api/diplomas?page=${page}&limit=${limit}`)
          if(!response.ok){
             throw new Error("faild")
          }
          return await response.json()
      }
      

