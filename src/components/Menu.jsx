export function Menu() {
  return (
      <div className="flex flex-row bg-blue-400 justify-between p-3">
        <div className="w-100% h-7">
          <h5 className="text-white text-3xl text-center">Tortas Ahogadas Zadki</h5>
        </div>
        <div className="flex flex-row justify-around gap-3">
          <a href="#" className="text-gray-200 text-2xl">Inicio</a>
          <a href="#" className="text-gray-200 text-2xl">Carrito de Compra</a>
        </div>
      </div>
  )
}
