export default function EmptyState({ title, text , children }){
    return (
        <div className="rounded-3xl border border-dashed border-line bg-white/60 px-6 py-14 text-center">
            <p className="text-lg font-bold">{title}</p>
            {text && <p className="mx-auto mt-2 max-w-sm text-sm text-muted">{text}</p>}
            {children && <div className="mt-6 flex justify-center">{children}</div>}
        </div>
    );
}