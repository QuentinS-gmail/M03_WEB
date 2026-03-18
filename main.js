var imagehamburger = document.getElementById("imagehamburger");
imagehamburger.addEventListener('click',afficher_nav);
imagehamburger.addEventListener('click',ajax);

function afficher_nav(){
document.getElementById("nav").style.display="block";
document.getElementById("AccueilNav").addEventListener('click',AfficherAccueil);
document.getElementById("LumiereNav").addEventListener('click',AfficherLumiere);
document.getElementById("PriseNav").addEventListener('click',AfficherPrise);
// document.getElementById("CapteurNav").addEventListener('click',AfficherCapteur);
// document.getElementById("PlanNav").addEventListener('click',AfficherPlan);
}   

var Fermer = document.getElementById("Fermer");
Fermer.addEventListener('click',fermer_nav);
     
function fermer_nav(){
document.getElementById("nav").style.display="none";
}  

// function AfficherAccueil(){
//     document.getElementById("section").style.display="block";
//     document.getElementById('Lumiere').style.display="none";
//     document.getElementById('Prise').style.display="none";
//     document.getElementById('Capteur').style.display="none";
//     document.getElementById('Plan').style.display="none";
//     fermer_nav();

// }

function AfficherAccueil(){ 
    fermer_nav();
    var Accueil="<h1>Application</h1><p>Ce site web permet d'afficher et de controler des modules zigbee compatible avec la clé de marque Phoscon. Un menu vous permettra de naviguer entre vos prises,vos lumières ou vos capteurs présent dans votre maison;</p>";
        Accueil = Accueil+"<h1>Matériel</h1>";
        Accueil = Accueil+"<ul>";
        Accueil = Accueil+   "<li>Raspberry PI</li>";
        Accueil = Accueil+   "<li>Clé Zigbee (Phoscon)</li>";
        Accueil = Accueil+   "<li>Prises zigbee</li>";
        Accueil = Accueil+   "<li>Capteurs zigbee</li>";
        Accueil = Accueil+   "<li>Lumières zigbee</li>";
        Accueil = Accueil+"</ul>";
        Accueil = Accueil+"<h1>Navigation</h1>";
    
    document.getElementById('section').innerHTML=Accueil;
}



function AfficherLumiere(){ 
    fermer_nav();
    ajaxlumiere();
}

function AfficherPrise(){ 
    fermer_nav();
    ajaxprise();
}


///////

function ajax(){
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function(){
        if (this.readyState == 4 && this.status == 200) {
            var reponse=this.responseText;
            var objetJSON=JSON.parse(reponse);
                console.log(objetJSON);
                console.log("Temp:",objetJSON.main.temp,"°C");
                console.log("Country",objetJSON.sys.country);
                console.log("Ville",objetJSON.name);

             var Ville = document.getElementById("Ville");
            Ville.innerHTML = "Ville : " + objetJSON.name;

            var Pays = document.getElementById("Pays");
            Pays.innerHTML = "Pays : " + objetJSON.sys.country;

            var Temp = document.getElementById("Temp");
            Temp.innerHTML = "Temp : " + objetJSON.main.temp + "°C";
            
            var icone = objetJSON.weather[0].icon;
            document.getElementById("iconeMeteo").src = "https://openweathermap.org/img/wn/"+icone+"@2x.png";
                
        }
    };
    xhttp.open("get","https://api.openweathermap.org/data/2.5/weather?lat=48.76667&lon=2.66667&appid=4c3a00a54e090c26a48d88c93af33440&units=metric");
    xhttp.send();
}

function onlumiere(etat){
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function(){
        if (this.readyState == 4 && this.status == 200) {
            var reponse=this.responseText;
            var objetJSON=JSON.parse(reponse);
                console.log(objetJSON);

        }
    }

    id=etat.id;
    console.log(id);

    xhttp.open('put',"http://172.20.21.230/api/6052F22110/lights/"+id+"/state ");
    xhttp.send('{"on":true}'); 
}

function offlumiere(etat){
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function(){
        if (this.readyState == 4 && this.status == 200) {
            var reponse=this.responseText;
            var objetJSON=JSON.parse(reponse);
                console.log(objetJSON);
        }
    }

    id=etat.id;
    console.log(id);

    xhttp.open('put',"http://172.20.21.230/api/6052F22110/lights/"+id+"/state");
    xhttp.send('{"on":false}'); 
}

function onprise(etat){
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function(){
        if (this.readyState == 4 && this.status == 200) {
            var reponse=this.responseText;
            var objetJSON=JSON.parse(reponse);
                console.log(objetJSON);
        }
    }

    id=etat.id;
    console.log(id);

    xhttp.open('put',"http://172.20.21.230/api/6052F22110/lights/"+id+"/state ");
    xhttp.send('{"on":true}'); 
}

function offprise(etat){
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function(){
        if (this.readyState == 4 && this.status == 200) {
            var reponse=this.responseText;
            var objetJSON=JSON.parse(reponse);
                console.log(objetJSON);
        }
    }

    id=etat.id;
    console.log(id);

    xhttp.open('put',"http://172.20.21.230/api/6052F22110/lights/"+id+"/state");
    xhttp.send('{"on":false}'); 
}

function ajaxlumiere(){
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {

            var reponse=this.responseText;
            var objejson = JSON.parse(reponse);
            var Lumiere_html = "<h1>Controle des lumière connectées</h1>";
            var prise_html = "<h1>Controle des prises connectées</h1>";

            for (num in objejson){

                let uniqueid = objejson[num].uniqueid;
                let etat = objejson[num].state.on;
                let type = objejson[num].type;

                if(type == "Extended color light"){
                    Lumiere_html = Lumiere_html + '<div id="div_Lu"><img src="lightbulb.png" id="l_'+num+'" alt="lumiere"></img> ';
                    Lumiere_html = Lumiere_html + '<button onclick="onlumiere(this)" id="'+num+'">ON</button><button onclick="offlumiere(this)" id="'+num+'">OFF</button></div>';
                    console.log(num);
                }

            }
            var lum = document.getElementById("section");
            lum.innerHTML = Lumiere_html;

        }
    }
    xhttp.open('get',"http://172.20.21.230/api/6052F22110/lights");
    xhttp.send();
}

function ajaxprise(){
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {

            var reponse=this.responseText;
            var objejson = JSON.parse(reponse);
            var Lumiere_html = "<h1>Controle des lumière connectées</h1>";
            var prise_html = "<h1>Controle des prises connectées</h1>";

            for (num in objejson){

                let uniqueid = objejson[num].uniqueid;
                let etat = objejson[num].state.on;
                let type = objejson[num].type;

               if(type == "On/Off plug-in unit"){
                   
                    prise_html = prise_html + '<div id="div_Lu"><img src="plugin.png" id="l_'+num+'" alt="prise"></img>';
                    prise_html = prise_html + '<button onclick="onprise(this)" id="'+num+'">ON</button><button onclick="offprise(this)" id="'+num+'">OFF</button></div>'; 
                }

            }

            var pri = document.getElementById("section");
            pri.innerHTML = prise_html;
        }
    }
    xhttp.open('get',"http://172.20.21.230/api/6052F22110/lights");
    xhttp.send();
}