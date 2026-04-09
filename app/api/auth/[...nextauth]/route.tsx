import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
// import GoogleProvider from "next-auth/providers/google";
// import GithubProvider from "next-auth/providers/github";


const handler = NextAuth({
    providers : [
        CredentialsProvider({
            name : " email",
            credentials : {
                username : {label: "Username" , type:"text" , placeholder : "vikas@gmail.com"},
                password : {label : "password" , type:"password"}
            },
            async authorize(credentials , req) {
                const username = credentials?.username;
                const password = credentials?.password;
                console.log(username)
                console.log(password)
                console.log(req)
                
                const user = {
                    name : "vikas",
                    id : "1",
                    username : "vikas@gmail.com"
                }

                if (user){
                    return user;
                }else{
                    return null;
                }
            }

        })        
        // GoogleProvider({
        //     clientId : "xxxx",
        //     clientSecret : "ascdddc"
        // }) , 
        // GithubProvider({
        //     clientId : "xxxx",
        //     clientSecret : "ascdddc"
        // }) , 


    ]
})

export {handler as GET , handler as POST}