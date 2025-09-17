"use server"

import {createClient} from "@/util/supabase/supabaseServer"

export async function createCanvas(){
  const supabase = await createClient()
  const user = await supabase.auth.getUser()
  if(!user.data.user) {
    throw new Error("Not authenticated")
  }
  const {data, error} = await supabase.from("canvas").insert({
    user_id: user.data.user.id,
    name: "Untitled Canvas"
  }).select().single()

}

export async function deleteCanvas(canvasId: string){
  const supabase = await createClient()
  const user = await supabase.auth.getUser()
  if(!user.data.user) {
    throw new Error("Not authenticated")
  }
  const {data, error} = await supabase.from("canvas").delete().eq("id", canvasId).select().single()
}


export async function renameCanvas(canvasId: string, newName: string){
  const supabase = await createClient()
  const user = await supabase.auth.getUser()
  if(!user.data.user) {
    throw new Error("Not authenticated")
  }
  const {data, error} = await supabase.from("canvas").update({
    name: newName
  }).eq("id", canvasId).select().single()
}

export async function fetchCanvasesList(){
  const supabase = await createClient()
  const user = await supabase.auth.getUser()
  if(!user.data.user) {
    throw new Error("Not authenticated")
  }
  const {data, error} = await supabase.from("canvas").select("id, name").eq("user_id", user.data.user.id)
  if(error){
    throw new Error(error.message)
  }
  return data
}

export async function fetchCanvasById(canvasId: string){}