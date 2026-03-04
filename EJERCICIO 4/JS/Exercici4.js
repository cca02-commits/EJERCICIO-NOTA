
function NOTA () {

        let n = document.getElementById("numero").value;

        if(n<5) {
            document.getElementById("output").innerHTML = "SUSPENDIDO";

        }
        
        else{
            document.getElementById("output").innerHTML = "APROBADO"
        }
}