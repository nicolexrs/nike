import SportItem from "../component/sport-item";
import sports from "../data-sources/sports"

export default function Explore() {
 
  return (
    <section>
      <div className="flex justify-center ">
        <div className="bg-blue-300 gap-2 h-100 w-[50%] p-4 justify-end flex flex-col items-start">
          <p className="text-xl font-semibold">Nike Sportware</p>
          <p className="text-3xl font-bold">Styled by Sauce Gardner</p>
          <button className="bg-white px-3 py-2 rounded-4xl text-lg font-semibold">
            Shop
          </button>
        </div>
        <div className="bg-red-300 gap-2 h-100 w-[50%] p-4 justify-end flex flex-col items-start">
          <p className="text-xl font-semibold">Sabrina 3 'Radiant'</p>
          <p className="text-3xl font-bold">Build Your Game Like The Best</p>
          <button className="bg-white px-3 py-2 rounded-4xl text-lg font-semibold">
            Shop
          </button>
        </div>
      </div>
      <div className="flex gap-8 justify-center p-8">
        {sports.map((sport, i) => (
          <SportItem
            key={i}
            category={sport.category}
            author={sport.author}
            background={sport.background}
          />
        ))}
      </div>
    </section>
  );
}
