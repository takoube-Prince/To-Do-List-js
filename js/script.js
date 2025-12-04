let list_taches = null;
if(localStorage.getItem('liste') == null){
    list_taches = new Array();
}else{
    list_taches = JSON.parse(localStorage.getItem('liste'));
    for(let i= 0; i< list_taches.length; i++){
        addTodolist(list_taches[i]);
    }
}


function addTodolist(tache){
    let str = '';
    str = str + '<div class="entete">';
    str = str + '<div class="entete_objet objet">';
    str = str + tache.objet;
    str = str + '</div>';
    str = str + '<div class="entete_option">';
    str = str + '<i class="fas fa-pencil-alt edit"></i>';
    str = str + '<i class="fas fa-trash-alt delete"></i>';
    str = str + '</div>';
    str = str + '</div>';
    str = str + '<div class="corps description">';
    str = str + tache.description;
    str = str + '</div>';
    str = str + '<div class="footer">';
    str = str + '<div class="footer_left date">';
    str = str + tache.date;
    str = str + '</div>';
    str = str + '<div class="footer_right">';
    str = str + '<span class="statut">';
    str = str + tache.statut;
    str = str + '</span>';
    str = str + '</div>';
    str = str + '</div>';

    let elt = document.createElement('div');
    elt.className = 'element';
    elt.id= tache.reference;
    elt.innerHTML= str;
    elt.ondblclick= function() {
        let statut= this.querySelector('.statut');
        this.classList.toggle('bg-second-color');
        if(statut.textContent.trim() == "En Cours") {
            statut.textContent = "Terminee";
        }else{
            statut.textContent= "En cours";
        }
    }
    elt.querySelector('.delete').onclick= function() {
        if(confirm('Etes vous sur de vouloir supprimer ?')){
            elt.remove();
        }
    }
    elt.querySelector('.edit').onclick= function(){
        document.querySelector("#reference").value= tache.reference;
        document.querySelector("#objet").value= tache.objet;
        document.querySelector("#priorite").value= tache.priorite;
        document.querySelector("#date").value= tache.date;
        document.querySelector("#description").value= tache.description;

        document.querySelector('legend').textContent= "Modifier la tache #" + tache.reference;
        let app_form = document.querySelector('#app_form');
        app_form.classList.remove('hide');
        app_form.classList.add('anim');
    }

    document.querySelector("#elements").appendChild(elt);
}


//Navigation
document.querySelector('#menu_add').onclick= function(){
    let app_form = document.querySelector('#app_form');
    if(app_form.classList.contains('hide')){
        app_form.classList.remove('hide');
        app_form.classList.add('anim');
    }else{
        app_form.classList.add('anim');
        app_form.classList.remove('hide');
    }
}

document.querySelector('form').onsubmit= function(){
    let objet = this.querySelector('#objet').value;
    let priorite = this.querySelector('#priorite').value;
    let date = this.querySelector('#date').value;
    let description = this.querySelector('#description').value;
    let reference = this.querySelector('#reference');
    let statut = "En cours";

    if(reference.value == null || reference.value == ""){

        let  tache = {
            'reference': 'task' + Math.round(Math.random() * 1000),
            'objet': objet,
            'priorite': priorite,
            'date': date,
            'description': description,
            'statut': statut
        }

        addTodolist(tache);
        list_taches.push(tache);
        localStorage.setItem('liste', JSON.stringify(list_taches));
        

        alert("La Tache " + tache.objet + " a ete ajoutee avec success");
    }else{
        let  tache = {
            'reference': reference.value,
            'objet': objet,
            'priorite': priorite,
            'date': date,
            'description': description,
            'statut': statut
        }

        let elt = document.querySelector("#" + tache.reference);
        if(elt == null) {
            alert("Il semble que cette tache a ete supprime");
        }
        else{
            elt.querySelector('.objet').textContent = tache.objet;
            elt.querySelector('.description').textContent = tache.description;
            elt.querySelector('.date').textContent = tache.date;
            elt.querySelector('.statut').textContent = tache.statut;
            alert('La tache ' + tache.objet + 'a ete modifiee avec succes')
        }
    }

    reference.value = "";
    document.querySelector('legend').textContent= "Informations sur la tache";
    let app_form = document.querySelector('#app_form');
    app_form.classList.add('hide');
    app_form.classList.remove('anim');
    return false;
}

