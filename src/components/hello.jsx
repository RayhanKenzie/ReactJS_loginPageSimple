function Hello({name, umur, kelas}) {
    return (
        <div className="bg-amber-600 p-6 rounded-lg shadow-lg max-w-sm">
        <p className="text-white font-bold text-xl mb-3">Hello, {name}!</p>
        <p className="text-white text-sm mb-2">Umur: {umur}</p>
        <p className="text-white text-sm">Kelas: {kelas}</p>
        </div>
    )
}

export default Hello;