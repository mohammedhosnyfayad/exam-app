import { jwtDecode } from "jwt-decode";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const AuthOption :NextAuthOptions = {
    providers:[
        Credentials({
            name:"my login",

            credentials:{
                username:{label:"username" ,type:"text"},
                password:{label:"password",type:"password"}
            },
            async authorize(credentials){
                    const ResponseEmail = await fetch(`${process.env.API}/api/auth/login` ,{
        method:"POST",
        body:JSON.stringify({ 
            username : credentials?.username,
            password:credentials?.password
         }),
        headers:{
        'Content-Type': 'application/json' 
        }
    })
    const payload = await ResponseEmail.json()
    console.log(ResponseEmail.status, payload);
console.log(payload.payload.message);
            if (!ResponseEmail.ok || payload.success === false) {
                
      throw new Error(payload.message);
    }

    
    const IDdata :{userId : string} = jwtDecode(payload.payload.token)
    console.log("IDdata" , IDdata.userId);
    

                return {
                    id:IDdata.userId,
                    username:payload.payload.user.username,
                    token:payload.payload.token,
                    email:payload.payload.user.email,
                    role:payload.payload.user.role,
                }
            }
        })
    ],
    callbacks:{
        jwt({token  , user}) {
    if (user) {
        token.id = user.id;
        token.token = user.token;
        token.username = user.username;
        token.role = user.role;
    }
            return token
        },
        session({session , token}) {
            if(session){
            session.id = token.id
            session.username=token.username
            session.role=token.role
            console.log("sedata" , token);
            
            }
            // session.username = token.id
            return session
        }
    },
    pages:{
        signIn:"/login"
    }
}