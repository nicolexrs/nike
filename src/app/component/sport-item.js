export default function SportItem({author , background , category }){
    return(
        <div className={`${background} bg-center bg-contain border shadow-2xl relative h-80 w-60 p-4 flex flex-col justify-end items-center rounded-2xl`}>
            <p className="rotate-90 absolute z-50 right-0 top-8">{author}</p>
             <button className="bg-white px-3 py-2 rounded-4xl text-sm font-semibold">
            shop {category}
          </button>
        </div>
    )
}