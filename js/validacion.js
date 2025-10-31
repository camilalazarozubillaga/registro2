let form = document.querySelector('form')
let inputValue = document.getElementsByClassName('form-control')
let password1 = document.getElementById('password1')
let password2 = document.getElementById('password2')
let email = document.getElementById('email')

// Checkbox y elementos de feedback
let checkbox = document.getElementById('terminos')
let btnModal = document.getElementById('btnModal')
let textoTerminos = document.getElementById('textoTerminos')

// Función de validación de inputs
function validarInputs() {
    for (const input of inputValue) {
        let feedback = input.nextElementSibling

        if (input.value.trim() === '') {
            input.classList.add('is-invalid')
            input.classList.remove('is-valid')
            feedback.innerHTML = 'Este campo es obligatorio'
            continue
        }

        if (input === email && !email.checkValidity()) {
            input.classList.add('is-invalid')
            input.classList.remove('is-valid')
            feedback.innerHTML = 'Ingrese un email válido'
            continue
        }

        if (input === password1 && password1.value.length < 6) {
            input.classList.add('is-invalid')
            input.classList.remove('is-valid')
            feedback.innerHTML = 'La contraseña debe tener al menos 6 caracteres'
            continue
        }

        if (input === password2) {
            if (!password1.classList.contains('is-valid')) {
                input.classList.add('is-invalid')
                input.classList.remove('is-valid')
                feedback.innerHTML = 'Primero debe validar la contraseña'
                continue
            }
            if (password2.value !== password1.value) {
                input.classList.add('is-invalid')
                input.classList.remove('is-valid')
                feedback.innerHTML = 'Las contraseñas no coinciden'
                continue
            }
        }

        input.classList.remove('is-invalid')
        input.classList.add('is-valid')
    }
}

// Validación checkbox
function validarCheckbox() {
    if (!checkbox.checked) {
        checkbox.classList.add('is-invalid')
        checkbox.classList.remove('is-valid')
        textoTerminos.innerHTML = 'Debes aceptar los términos'
        btnModal.classList.add('btn-danger')
    } else {
        checkbox.classList.remove('is-invalid')
        checkbox.classList.add('is-valid')
        textoTerminos.innerHTML = ''
        btnModal.classList.remove('btn-danger')
    }
}

// Submit del formulario
form.addEventListener('submit', (e) => {
    e.preventDefault()
    validarInputs()
    validarCheckbox()

    // Solo enviar si todo es válido
    let todoValido = [...inputValue].every(input => input.classList.contains('is-valid')) && checkbox.checked
    if (todoValido) {
        alert('Formulario enviado correctamente!')
        form.reset(),
        [...inputValue].forEach(input => input.classList.remove('is-valid', 'is-invalid')),
        checkbox.classList.remove('is-valid', 'is-invalid'),
        textoTerminos.innerHTML = '',
        btnModal.classList.remove('btn-danger')
    }
}),

// Feedback en tiempo real
form.addEventListener('input', () => {
    validarInputs()
    validarCheckbox()
})
checkbox.addEventListener('change', validarCheckbox)
