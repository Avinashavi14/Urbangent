import {connect} from "@/lib/db";

export async function GET(){
    await connect();

    return new Response(JSON.stringify({message : "Database connectes Sucessfully"}),{
        headers :{"Content-type" : "application/json"},
    })
}