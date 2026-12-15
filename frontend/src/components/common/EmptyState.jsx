export default function EmptyState({ title, children }){
    return (
        <div className="rounded-lg border border-line bg-white p-6 text-center">
            <p className="font-semibold">{title}</p>
            {children && <div className="mt-6 flex justify-center">{children}</div>}
        </div>
    );
}
