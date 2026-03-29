const prompt = require('prompt-sync')({sigint: true}); //pour appeler la fonction prompt
let idAcc = prompt("Veuillez entrer le numéro du compte : "); //demander le numero du compte

//creaton le la liste des comptes
function Compte(id, nom, prenom, passwrd, solde) {
    this.idCompte=id;
    this.nomCompte=nom;
    this.prenomCompte=prenom;
    this.passwordCompte=passwrd;
    this.soldeCompte=solde; 
}
let listCompte = [];
let compte1 = new Compte("00001", "kevin", "Emmanuel", "123456", 1000000);
listCompte.push(compte1);
let compte2 = new Compte("00002", "Smith", "William", "123654", 2000000);
listCompte.push(compte2);
let compte3 = new Compte("00003", "Chaplin", "Charlie", "123789", 3000000);
listCompte.push(compte3);
let compte4 = new Compte("00004", "Gates", "Bill", "123987", 4000000);
listCompte.push(compte4);
let compte5 = new Compte("00005", "Jobs", "Steve", "123456", -100000);
listCompte.push(compte5);

//rechercher le compte

for(let i =0; i < listCompte.length; i++) {
    if(listCompte[i].idCompte === idAcc){
        console.log("Bienvenue sur votre compte " + listCompte[i].prenomCompte + " " + listCompte[i].nomCompte);
        console.log("Vous souhaitez faire quelles operation ?");
        console.log("1- Faire un retrait");
        console.log("2- Faire un depot");
        console.log("3- Consulter votre solde");
        let operation = prompt("Choisir une operation: ");
        //operation bancaire
        switch(operation) {
            case "1":
                console.log("Vous souhaitez retier : ");
                console.log("1- 10 000 Ariary");
                console.log("2- 20 000 Ariary");
                console.log("3- 50 000 Ariary");
                console.log("4- Autre montant ");
                let retrait = prompt("Choisir un montant de retrait: ");
                switch(retrait) {
                        case "1": //retrait de 10 000 Ariary
                            if(listCompte[i].soldeCompte >= 10000) {
                                listCompte[i].soldeCompte -= 10000;
                                console.log("Votre retrait de 10 000 Ariary a été effectué avec succès. Votre nouveau solde est de : " + listCompte[i].soldeCompte + " Ariary");
                            } else {
                                console.log("Solde insuffisant pour effectuer ce retrait.");
                            };
                            break;
                        case "2": //retrait de 20 000 Ariary
                            if(listCompte[i].soldeCompte >= 20000) {
                                listCompte[i].soldeCompte -= 20000;
                                console.log("Votre retrait de 20 000 Ariary a été effectué avec succès. Votre nouveau solde est de : " + listCompte[i].soldeCompte + " Ariary");
                            } else {
                                console.log("Solde insuffisant pour effectuer ce retrait.");
                            }
                            break;
                        case "3": //retrait de 50 000 Ariary
                            if(listCompte[i].soldeCompte >= 50000) {
                                listCompte[i].soldeCompte -= 50000;
                                console.log("Votre retrait de 50 000 Ariary a été effectué avec succès. Votre nouveau solde est de : " + listCompte[i].soldeCompte + " Ariary");
                            } else {
                                console.log("Solde insuffisant pour effectuer ce retrait.");
                            }
                            break;
                        case "4": //retrait d'un autre montant
                            let montant = prompt("Veuillez saisir un autre montant : ");  
                            if(listCompte[i].soldeCompte >= montant) {
                                listCompte[i].soldeCompte -= montant;
                                console.log("Votre retrait de " + montant + " Ariary a été effectué avec succès. Votre nouveau solde est de : " + listCompte[i].soldeCompte + " Ariary");
                            } else {
                                console.log("Solde insuffisant pour effectuer ce retrait.");
                            }   
                            break;
                        default:
                            console.log("Option de retrait invalide.");
                            break;
                } 
                break;

            case "2":  //depot
                console.log("Vous souhaitez faire un depot : " + listCompte[i].soldeCompte + " Ariary");
                let depot = prompt("Veuillez saisir le montant de votre depot : ");
                listCompte[i].soldeCompte += parseInt(depot);
                console.log("Votre depot de " + depot + " Ariary a été effectué avec succès. Votre nouveau solde est de : " + listCompte[i].soldeCompte + " Ariary");
                break;

            case "3":
                console.log("Votre solde est de : " + listCompte[i].soldeCompte + " Ariary");
                break;

            default:
                console.log("Option de retrait invalide.");
            break;
        }
    }
}
