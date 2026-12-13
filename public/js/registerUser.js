 const signUpForm =  document.getElementById('sign-up')
 const errorMessage = document.getElementById('error-message')

 signUpForm.addEventListener('submit',async (e) => {
    e.preventDefault()

    const fullName = document.getElementById('full-name').value.trim()
    const email = document.getElementById('email').value.trim()
    const username = document.getElementById('username').value.trim()
    const password = document.getElementById('password').value.trim()
    const submitBtn = document.getElementById('submit-btn')

   errorMessage.textContent = ''
   submitBtn.disabled = true
   
   try{
      const res =  await fetch('/api/auth/register' ,{
         method :'POST',
         headers : {
            'Content-Type' : "application/json"
         },
         body : JSON.stringify({fullName,email,username,password})
      })

   const data = await res.json()
   if(res.ok){
      window.location.href = 'login.html'
   } else{
      errorMessage.textContent = data.error || 'Registration failed. Please try again.'
      }
   }
   catch(err){
      console.error('Network error:', err)
      errorMessage.textContent = 'Unable to connect. Please try again.'
   }
   finally{
      submitBtn.disabled = false
   }
 })
