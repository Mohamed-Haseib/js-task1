const fields = [
    {label : 'First name' , type: "text" , id : "firstname" , placeholder : "first name"},
    {label : "Last name" , type : "text" , id : "lastname" , placeholder : "last name"},
    {label : "Email" , type : "email" , id : 'email' , placeholder : 'example@gmail.com'},
    {label : 'Passsword' , type : 'password' , id : 'password' , placeholder : 'password'},
    {label : 'Passsword check' , type : 'password' , id : 'password_check' , placeholder : 'password'},
    {label : 'phone number' , type : 'tel' , id : 'phonenumber' , placeholder : '0123456789'},
    {label : 'date of birth' , type : 'dob' , id : 'dob'}
]

var form_div = document.getElementById('form_div')
var form = document.createElement('form')

fields.forEach(field=>{
    var wrapper = document.createElement('div')
    wrapper.classList.add("field")
    
    const label =
    document.createElement("label");
    label.htmlFor = field.id;
    label.textContent = field.label;
    wrapper.appendChild(label)

    if (field.type == "dob"){

        const day =
        document.createElement('select')
        day.id = 'dob_day'
        const d_start =
        document.createElement('option')
        d_start.value = ''
        d_start.textContent = "Day"
        day.appendChild(d_start)
        for(let i = 1 ; i <=31 ; i++){
            const day_option =
            document.createElement('option')
            day_option.value = i;
            day_option.textContent = i;
            day.appendChild(day_option)
        } 
        day.required = true
            
        

        

        const month =
        document.createElement('select')
        month.id = 'dob_month'
        const m_start = 
        document.createElement('option')
        m_start.value = ''
        m_start.textContent = "Month"
        month.appendChild(m_start)
        for(let i = 1 ; i<=12 ;i++){
            const month_option =
            document.createElement('option')
            month_option.value = i
            month_option.textContent = i
            month.appendChild(month_option)
        }

        month.required = true

        const year = 
        document.createElement('select')
        year.id = "dob_year"
        const y_start = 
        document.createElement('option')
        y_start.value = ''
        y_start.textContent = "Year"
        year.appendChild(y_start)
        for (let i = 1960 ; i <= 2025 ; i++){
            const year_option =
            document.createElement('option')
            year_option.value = i
            year_option.textContent = i
            year.appendChild(year_option)
        }

        year.required = true

        wrapper.appendChild(day)
        wrapper.appendChild(month)
        wrapper.appendChild(year)

    }else{
        const input =
        document.createElement('input');
        input.type = field.type;
        input.id = field.id;
        input.placeholder = field.placeholder;
        wrapper.appendChild(input)
        input.required = true;
    }
    

    
    
    form.appendChild(wrapper)

    
})
const btn =
    document.createElement("button")
    btn.type = 'submit'
    btn.textContent = 'Submit'
    form.appendChild(btn)

    form_div.appendChild(form)

form.addEventListener('submit' , function (e){
    e.preventDefault();

    var firstname = document.getElementById("firstname").value.trim()
    var lastname = document.getElementById("lastname").value.trim()
    var email = document.getElementById('email').value.trim()
    var password = document.getElementById('password').value.trim()
    var password_check = document.getElementById('password_check').value.trim()
    var phonenumber = document.getElementById('phonenumber').value.trim()

    if (firstname.length < 3 || lastname.length < 3){
        alert('First name and last name must be at least 3 characters')
    }else if(/[\d\W]/.test(firstname) || /[\d\W]/.test(lastname)){
        alert("First name and last name mustn't contain number or special character")
    }else if (phonenumber.length != 11){
        alert("Phone number must be 11 numbers")
    }else if(/[a-zA-Z]/.test(phonenumber)){
        alert("Phone number mustn't contain only numbers")
    }else if(!email.includes('@gmail.com')){
        alert('Email must end with @gamil.com')
    }else if (password.length < 8){
        alert('Password must be at least 8 characters')
    }else if (!(/[a-z]/.test(password) && /[A-Z]/.test(password) && /\W/.test(password))){
        alert('Password must contain at least one small letter and one capital letter and one special character')
    }else if (password_check != password){
        alert ('Password check does not match the password')
    }else{
        alert("Welcome to the website")
    }
})
    


    