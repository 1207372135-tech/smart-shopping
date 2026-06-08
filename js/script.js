$(document).ready(function () {

    $("#calcular").click(function () {

        let cliente = $("#cliente").val();
        let producto = $("#producto").val();
        let precio = parseFloat($("#precio").val());
        let cantidad = parseInt($("#cantidad").val());

        if (cliente === "" || producto === "" || isNaN(precio) || isNaN(cantidad)) {
            $("#salida").html("⚠️ Por favor completa todos los campos");
            return;
        }

        let subtotal = precio * cantidad;
        let iva = subtotal * 0.15;
        let total = subtotal + iva;

        $("#salida").html(`
            <p><strong>Cliente:</strong> ${cliente}</p>
            <p><strong>Producto:</strong> ${producto}</p>
            <p><strong>Subtotal:</strong> $${subtotal.toFixed(2)}</p>
            <p><strong>IVA (15%):</strong> $${iva.toFixed(2)}</p>
            <p><strong>Total a pagar:</strong> $${total.toFixed(2)}</p>
        `);

    });

});