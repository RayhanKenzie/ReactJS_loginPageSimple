function Button({type = "button", onClick, onSubmit, children}) {
    const handleClick = onClick || onSubmit;
    return (
            <button 
                type={type}
                onClick={handleClick}
                className="flex items-center justify-center h-12 px-6 w-64 bg-blue-600 mt-8 rounded font-semibold text-sm text-blue-100 hover:bg-blue-700"
            >
                {children}
                
            </button>
    )
}

export default Button;