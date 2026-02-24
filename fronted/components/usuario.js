export const armarCardUsuario = (elemento, { id, nombre, documento, ciudad_id, genero_id, correo }) => {

  // Creción de los elementos
  const div = document.createElement('div');
  const header = document.createElement('div')
  const btnEliminar = document.createElement('button')
  const iconEliminar = document.createElement('i')
  const body = document.createElement('div')
  const grupoNombre = document.createElement('div');
  const claveNombre = document.createElement('p')
  const valorNombre = document.createElement('p')
  const grupoDocumento = document.createElement('div');
  const claveDocumento = document.createElement('p')
  const valorDocumento = document.createElement('p')
  const grupoGenero = document.createElement('div');
  const claveGenero = document.createElement('p')
  const valorGenero = document.createElement('p')
  const grupoCiudad = document.createElement('div');
  const claveCiudad = document.createElement('p')
  const valorCiudad = document.createElement('p')
  const grupoCorreo = document.createElement('div');
  const claveCorreo = document.createElement('p')
  const valorCorreo = document.createElement('p')
  const footer = document.createElement('div')
  const btnEditar = document.createElement('button')

  // entidades
  div.setAttribute('data-card-id', id);

  // agregra estilos y atributos
  div.classList.add('card')
  header.classList.add('card__header')
  btnEliminar.classList.add('btn', 'btn--sm', 'btn--danger', 'delete')
  iconEliminar.classList.add('bi', 'bi-trash')
  body.classList.add('card__body')
  btnEditar.classList.add('btn', 'btn--boder', 'edit')
  footer.classList.add('card__footer')

  // Elmento de texto
  btnEditar.textContent = "Editar"
  claveDocumento.textContent = "Documento";
  claveNombre.textContent = "Nombre";
  claveGenero.textContent = "Genero";
  claveCiudad.textContent = "Ciudad";
  claveCorreo.textContent = "Correo";

  valorDocumento.textContent = documento;
  valorNombre.textContent = nombre;
  valorGenero.textContent = genero_id;
  valorCiudad.textContent = ciudad_id;
  valorCorreo.textContent = correo;

  // Agregamos los elementos
  btnEliminar.append(iconEliminar)
  header.append(btnEliminar)
  grupoNombre.append(claveNombre, valorNombre)
  grupoDocumento.append(claveDocumento, valorDocumento)
  grupoGenero.append(claveGenero, valorGenero)
  grupoCiudad.append(claveCiudad, valorCiudad)
  grupoCorreo.append(claveCorreo, valorCorreo)
  body.append(grupoNombre, grupoDocumento, grupoGenero, grupoCiudad, grupoCorreo)
  footer.append(btnEditar)
  div.append(header, body, footer)

  elemento.append(div)
} 