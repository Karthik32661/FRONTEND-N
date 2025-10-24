import React, { Component } from 'react'
import './App.css';
import { BASEURL, callApi, setSession } from './api';
// ...existing code...
class App extends Component {
  constructor()
  {
    super();
    // bind handlers used as callbacks / event handlers
    this.userRegistration = this.userRegistration.bind(this);
    this.forgotPassword = this.forgotPassword.bind(this);
    this.signin = this.signin.bind(this);
    this.showSignin = this.showSignin.bind(this);
    this.showSignup = this.showSignup.bind(this);
    this.closeSignin = this.closeSignin.bind(this);
    this.getResponse = this.getResponse.bind(this);
    this.forgotPasswordResponse = this.forgotPasswordResponse.bind(this);
    this.signinResponse = this.signinResponse.bind(this);
  }

  showSignin(){
    const popup = document.getElementById("popup");
    const signin = document.getElementById("signin");
    const signup = document.getElementById("signup");
    const popupHeader = document.getElementById("popupHeader");
    popupHeader.innerHTML = "Login";

    signup.style.display = "none";
    signin.style.display = "block";
    popup.style.display = "block";

    const username = document.getElementById("username");
    const password = document.getElementById("password");
    if(username) username.value = "";
    if(password) password.value = "";
  }

  showSignup(){
    const popup = document.getElementById("popup");
    const signin = document.getElementById("signin");
    const signup = document.getElementById("signup");
    const popupHeader = document.getElementById("popupHeader");
    popupHeader.innerHTML = "Create an account";
    signup.style.display = "block";
    signin.style.display = "none";
    popup.style.display = "block";

    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const role = document.getElementById("role");
    const signuppassword = document.getElementById("signuppassword");
    const confirmPassword = document.getElementById("confirmPassword"); // fixed id case
    if(fullname) fullname.value = "";
    if(email) email.value = "";
    if(role) role.value = "";
    if(signuppassword) signuppassword.value = "";
    if(confirmPassword) confirmPassword.value = "";
  }

  closeSignin(event)
  {
    if(event.target.id === "popup"){
      const popup = document.getElementById("popup");
      if(popup) popup.style.display = "none";
    }
  }

  userRegistration()
  {
    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const role = document.getElementById("role");
    const signuppassword = document.getElementById("signuppassword");
    const confirmPassword = document.getElementById("confirmPassword");

    if(fullname) fullname.style.border="";
    if(email) email.style.border="";
    if(role) role.style.border="";
    if(signuppassword) signuppassword.style.border="";
    if(confirmPassword) confirmPassword.style.border="";

    if(!fullname || fullname.value==="")
    {
      if(fullname) { fullname.style.border = "1px solid red"; fullname.focus(); }
      return;
    }
    if(!email || email.value==="")
    {
      if(email) { email.style.border = "1px solid red"; email.focus(); }
      return;
    }
    if(!role || role.value==="")
    {
      if(role) { role.style.border = "1px solid red"; role.focus(); }
      return;
    }
    if(!signuppassword || signuppassword.value==="")
    {
      if(signuppassword) { signuppassword.style.border = "1px solid red"; signuppassword.focus(); }
      return;
    }
    if(!confirmPassword || confirmPassword.value==="")
    {
      if(confirmPassword) { confirmPassword.style.border = "1px solid red"; confirmPassword.focus(); }
      return;
    }
    if(signuppassword.value !== confirmPassword.value)
    {
      signuppassword.style.border = "1px solid red";
      signuppassword.focus();
      return;
    }

    const data = JSON.stringify({
      fullname : fullname.value,
      role: role.value,
      email: email.value,
      password: signuppassword.value
    });
    callApi("POST", "http://localhost:8080/users1/signup", data, this.getResponse)
  }

  getResponse(res)
  {
    const resp = res.split('::');
    alert(resp[1]);

    if(resp[0] === "200")
    {
      const signin = document.getElementById("signin");
      const signup = document.getElementById("signup"); // fixed id
      if(signup) signup.style.display = "none";
      if(signin) signin.style.display = "block";
    }
  }

  forgotPassword(){
    const username = document.getElementById("username");
    if(username) username.style.border="";

    if(!username || username.value === "")
    {
      if(username) { username.style.border = "1px solid red"; username.focus(); }
      return;
    }
    const url = "http://localhost:8080/users1/forgotpassword/" + username.value;
    callApi("GET",url,"",this.forgotPasswordResponse);
  }

  forgotPasswordResponse(res){
    const data = res.split('::');
    const responseDiv = document.getElementById('responseDiv');
    if(responseDiv) {
      if(data[0] === "200")
        responseDiv.innerHTML = `<br/><br/><label style='color:green'>${data[1]}</label>`;
      else
        responseDiv.innerHTML = `<br/><br/><label style='color:red'>${data[1]}</label>`;
    } else {
      // fallback alert
      alert(data[1]);
    }
  }

  signin()
  {
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const responseDiv = document.getElementById('responseDiv');

    if(username) username.style.border = "";
    if(password) password.style.border = "";
    if(responseDiv) responseDiv.style.border = "";

    if(!username || username.value === "")
    {
      if(username) { username.style.border = "1px solid red"; username.focus(); }
      return;
    }
    if(!password || password.value === "")
    {
      if(password) { password.style.border = "1px solid red"; password.focus(); }
      return;
    }

    const data = JSON.stringify({
      email: username.value,
      password: password.value
    });

    callApi("POST",BASEURL +"users1/signin", data,this.signinResponse);
  }

  signinResponse(res)
  {
    const rdata = res.split('::');
    const responseDiv = document.getElementById('responseDiv');

    if(rdata[0] === "200")
    {
      setSession("csrid", rdata[1], 1);
      window.location.replace("/dashboard");
    }
    else
    {
      if(responseDiv) responseDiv.innerHTML = `<br/><br/><label style = "color:red">${rdata[1]}</label>`;
      else alert(rdata[1]);
    }
  }

  render() {
    return (
      <div id='container'>
        <div id='popup' onClick={this.closeSignin}>
          <div id='popupWindow'>
              <div id='popupHeader'>Login</div>
              <div id='signin'>
                <label className='usernameLabel'>User name*</label>
                <input type='text' id='username' />
                <label className='passwordLabel'>Password*</label>
                <input type='password' id='password' />
                <div className='forgotPassword'>Forgot <label onClick={this.forgotPassword}>Password</label></div>
                <button className='signinButton'onClick={this.signin}>Sign In</button>
                <div className='div1' id='responseDiv'></div>
                <div className='div2'>
                  Don't have an account?
                  <label onClick={this.showSignup}>SIGN UP NOW</label>
                  </div>
              </div>
              <div id='signup' style={{display:'none'}}>
                <label>Full Name</label>
                <input type='text' id='fullname' />
                <label>Email</label>
                <input type='text' id='email' />
                <label>Select Role*</label>
                <select id='role'>
                  <option value="" ></option>
                  <option value='1'>Admin</option>
                  <option value='2'>Employer</option>
                  <option value='3'>Job Seeker</option>
                </select>
                  <label>Password*</label>
                  <input type='password' id='signuppassword'/>
                  <label>Confirm Password</label>
                  <input type='password' id='confirmPassword' />
                  <button onClick={this.userRegistration}>Register</button>
                  <div>Already have an account? <span onClick={this.showSignin}>SIGN IN</span></div>
              </div>
          </div>
        </div>
        <div id='header'>
            <img className='logo' src='/logo.png' alt=''/>
            <div className='logoText'><span>Job</span> Portal</div>
            <img className='signinIcon' src='/user.png' alt='' onClick={this.showSignin}/>
            <label className='signinText' onClick={this.showSignin}>Sign In</label>
        </div>
        <div id='content'>
          <div className='text1'>INDIA'S #1 JOB PLATFORM</div>
          <div className='text2'>Your Job Search Ends here</div>
          <div className='text3'>Discover career opportinities</div>
          <div className='searchBar'>
            <input type='text' className='searchText'  placeholder='Search by "skill"'/>
            <input type='text' className='searchLocation' placeholder='Job Location'/>
            <button className='searchButton'>Search Jobs</button>
          </div>
          </div>
        <div id='footer'>
          <label className='copyrightText'>Copyright @ 2024 all right reserved.</label>
          <img className='socialmediaIcon' src='/facebook.png' alt='' />
          <img className='socialmediaIcon' src='/twitter.png' alt='' />
          <img className='socialmediaIcon' src='/linkedin.png' alt='' />
        </div>
    </div>
    );
  }
}
export default App;
// ...existing code...