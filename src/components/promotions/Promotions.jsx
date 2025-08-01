import MaquetCard from "../galeria";
import maquetas from "../../data/maquetas";



const Promotions = () => {
  return (
    <section className="container" id= 'galeria'>
      <div className="proyectos">
        <h3 className="titulo-proyectos">Galería de maquetas</h3>
      </div>

      <main className="product-list">
        {maquetas.map((product, index) => (
          <MaquetCard key={index} {...product} />
        ))}
      </main>
    </section>
  );
};

export default Promotions;
