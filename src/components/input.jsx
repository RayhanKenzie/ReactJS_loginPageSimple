export default function Input({ label, name, type = "text", onChange, value, placeholder, className }) {

    return (
        <div>
            {label && <div>{label}</div>}
            <input
                type={type} //nilai awalnya type text
                name={name}
                onChange={onChange}
                value={value}
                placeholder={placeholder}
                className="flex items-center h-12 px-4 w-64 bg-gray-200 mt-2 rounded focus:outline-none focus:ring-2"
            />
        </div>
    )
}