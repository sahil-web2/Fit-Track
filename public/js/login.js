const loginForm = document.getElementById('login-form')
const errorMessage = document.getElementById('error-message')

loginForm.addEventListener('submit' , async (e) => {
    e.preventDefault()

    const username = document.getElementById('username').value.trim()
    const password =  document.getElementById('password').value.trim()
    const submitBtn = document.getElementById('submit-btn')

    errorMessage.textContent = ''
    submitBtn.disabled = true

    try{
        const res = await fetch('/api/auth/login',{
            method : "POST",
            headers : {
                'Content-Type' :"application/json"
            },
            body : JSON.stringify({username , password})
        })

        const data =  await res.json()

        if(res.ok){
            window.location.href = 'dashboard.html'
        }else{
            errorMessage.textContent = data.error || "Login failed. Please try again"
        }
    }
    catch(err){
        console.error("Network Error" , err)
        errorMessage.textContent = "Unable to connect. Please try again"
    }
    finally{
        submitBtn.disabled = false
    }

})
