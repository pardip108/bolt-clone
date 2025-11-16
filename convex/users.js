import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const CreateUser = mutation({
    args:{
        name:v.string(),
        email:v.string(),
        picture:v.string(),
        uid:v.string(),
    },
    handler:async(ctx,args)=>{
        //if user already exist
        const user=await ctx.db
        .query("users")
        .filter((q) => q.eq(q.field("email"), args.email))
        .collect();
        console.log(user);
        //if not , then add user
        if(user?.length==0){
            const result = await ctx.db.insert("user", {
                name: args.name,
                email: args.email,
                picture: args.picture,
                uid: args.uid,
            });
            console.log("New user created:", result);
        }
    }
})

export const GetUser=query({
    args:{
        email:v.string()
    },
    handler:async(ctx,args)=>{
        const user=await ctx.db.query("users").filter((q) => q.eq(q.
        field("email"), args.email)).collect();
        //console.log("user from users.js", user);
        return user[0];

    }
})