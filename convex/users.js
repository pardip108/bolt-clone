import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const CreateUser = mutation({
    args:{
        name:v.string(),
        email:v.string(),
        picture:v.string(),
        uid:v.string(),
    },
    handler:async(ctx,arg)=>{
        //if user already exist
        const user=await ctx.db
        .query("users")
        .filter((q) => q.eq(q.field("email"), arg.email))
        .collect();
        console.log(user);
        //if not , then add user
        if(user?.length==0){
            const taskId = await ctx.db.insert("users", { text: args.text });
        }
    }
})