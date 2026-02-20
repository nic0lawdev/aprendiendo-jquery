function togleContent(){
// CAMBIAR EL CONTENIDO DEL PARRAFO QUE LE PASAMOS A TRAVES DE LA ID
    $('.parrafo').text('contenido cambiado');
    // AGREGAR CSS AL ELEMENTO QUE LE PASAMOS A TRAVES DE LA CLASE
    $('.parrafo').css('color', 'red');
    // MOSTRAR LOS ELEMENTOS QUE LE PASAMOS A TRAVES DE LA CLASE
    $('p.paraMostrar').show();    

    // OCULTAR LOS ELEMENTOS QUE LE PASAMOS A TRAVES DE LA CLASE
    $('p.paraOcultar').hide();

    // MOSTRAR LOS ELEMENTOS QUE LE PASAMOS A TRAVES DE LA CLASE CON UN EFECTO DE DESVANECIMIENTO
    $('p.paraMostrarConTransicion').fadeIn('slow');

}



function mostrarCard(){
    // ocultar la card luego de que se de click en el boton y vamos a simular un inicio de sesion
    $('div.contenedor-centrado').fadeOut('slow', function() {
        // una vez que se oculta la card, mostramos un mensaje de bienvenida
        $('div.contenedor-centrado').html('<h2>Bienvenido a la aplicación</h2>').fadeIn('slow');
       // ademas vamos a  ocultar el boton de iniciar sesion
        $('.btn').fadeOut('slow');
    });
}
// eesta funcion hace aparecer una card selecionada mediante una clase con una animacion de slide
function  slideDownCard(){
    $('div.card-pruebas').slideDown('fast')
}
// esta funcion hace desaparacer  una card selecionada mediante una clase con una animacion de slide
function  slideupCard(){
    $('.card-pruebas').slideUp('fast')
}

