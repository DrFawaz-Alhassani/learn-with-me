document.onload=(document.getElementById("qr").style.display="none");

function onn() {
    if (document.getElementById("cr").innerText==="تسجيل الدخول") {
        document.getElementById("box").style.transition="1s";
        
        document.getElementById("cr").innerText="انشاء حساب";
        document.getElementById("t1").style.display='none';
    document.getElementById("p1").style.display='none';
    document.getElementById("box").style.height="280px";
    document.getElementById("pp").style.display='block';
    document.getElementById("h3").innerText= " تسجيل الدخول ";
    document.getElementById("h33").innerText = "تسجيل الدخول";
    document.getElementById("qr").style.display="none";
    }
    
    else if(document.getElementById("cr").innerText==="انشاء حساب") {
    document.getElementById("box").style.transition="1s";
    
    document.getElementById("cr").innerText="تسجيل الدخول";
        
    document.getElementById("t1").style.display='block';
    document.getElementById("p1").style.display='block';
    document.getElementById("box").style.height="380px";
    
    document.getElementById("h3").innerText = "انشاء حساب";
    document.getElementById("h33").innerText = "انشاء حساب";
        document.getElementById("qr").style.display="none";
    }
    
}

function forge(param) {
    document.getElementById("qr").style.display="block";
    document.getElementById("h33").innerText = "تأكيد الرمز ";
    document.getElementById("h3").innerText = "استعادة الحساب";
        document.getElementById("t1").style.display="none";
        document.getElementById("pp").style.display="none";
        document.getElementById("p1").style.display="none";
        document.getElementById("box").style.transition="1s";
        document.getElementById("box").style.height="280px";
}

function cre(param) {
    if (document.getElementById("h33").innerText==="انشاء حساب") {
    alert("تم انشاء حسابك بنجاح")
    window.open("index.html")
    }else if(document.getElementById("h33").innerText==="تسجيل الدخول"){
        alert("تسجيل دخول ناجح")
        window.open("index.html")
    }else if(document.getElementById("h33").innerText==="تاكيد الرمز") {
        window.alert("تم تأكيد حسابك سيتم توجيهك لصفحة الاستعادة ")
        window.open("login.html")
    }
    else{
        window.alert("تم تأكيد حسابك سيتم توجيهك لصفحة الاستعادة ")
        window.open("login.html")
    }};