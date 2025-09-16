export default function Drawer({ close }) {
    const style = !close ? "active:translate-x-full": ""
  return (
     <div>
     <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/30 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
      <div
        className={`fixed right-0 top-0 z-50 h-screen w-[80vw] max-w-sm
          bg-white shadow-xl p-8 flex flex-col
          transform-gpu transition-transform duration-500 ease-out
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <button onClick={onClose} className="text-2xl self-end">
          ×
        </button>
       
      </div>
     </div>
  );
}
