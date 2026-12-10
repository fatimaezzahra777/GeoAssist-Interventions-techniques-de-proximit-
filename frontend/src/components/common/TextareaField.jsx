import { inputClass } from "./Field.jsx";

export default function TexteareaField({ label, id, error, className = "", ...props}){
    return (
        <div className="{className}">
            <label htmlFor="{id}" className>

            </label>
        </div>
    )
}