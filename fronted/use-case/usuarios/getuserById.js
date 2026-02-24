export const getUserById = async (userId) => {
  const solicitud = await fetch(`http://localhost:3001/usuarios/${userId}`);
  const data = await solicitud.json();
  return data;
}