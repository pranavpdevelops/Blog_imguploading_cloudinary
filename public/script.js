const form = document.getElementById("blogform")

form.addEventListener("submit",async(e)=>{
   e.preventDefault()

  const name = document.getElementById("name").value.trim()
   const description = document.getElementById("description").value.trim()
   const images=document.getElementById("images").files



const formdata = new FormData()

formdata.append("name",name)
formdata.append("description",description)

for (const image of images){
    formdata.append("image",image)
}

try {
      const response = await fetch("/api/blog",{
        method:"POST",
        body:formdata
      })
   
      const data = await response.json()
      form.reset()

} catch (error) {

    console.log(error,"something wrong")
}
})
