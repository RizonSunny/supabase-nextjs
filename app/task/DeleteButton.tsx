export default function CustomButton({ id, name, callback, style}: { id: number, name: string, callback: (formData: FormData) => void | Promise<void>, style: React.CSSProperties }) {
    return (
        <form action={callback}>
            <input type="hidden" name="id" value={id}/>
            <button type="submit" style={style}>
                {name}
            </button>
        </form>
    );
}
