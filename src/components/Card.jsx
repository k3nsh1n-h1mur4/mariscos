import  aguachilecamaron  from '../assets/aguachilecamaron.png';

export function Card({ title, image }) {
  return (
    <div className="w-200 h-200 bg-gray-300 mt-2 text-center">
      <div className="text-blue-400 text-2xl">
        <h2>{title}</h2>
      </div>
      <div className="w-150 h-150">
      <img src={image} alt="Aguachile de Camaron" />
      </div>
    </div>
  )
}


