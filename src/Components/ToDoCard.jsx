export function ToDoCard({ todo, onDelete, onEdit }) {
  return (
    <div className="mt-4 w-full border rounded-lg p-4 shadow-sm">
      <h3 className="text-lg font-semibold mb-1">
        Görev: {todo.name}
      </h3>

      <p className="text-gray-700 text-sm mb-2">
        {todo.explanation}
      </p>

      <p className="text-xs text-gray-400 mb-3">
        {todo.getTimeAgo()}
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(todo)}
          className="text-yellow-600 hover:underline"
        >
          Düzenle
        </button>

        <button
          onClick={() => onDelete(todo.id)}
          className="text-red-600 hover:underline"
        >
          Görevi sil
        </button>
      </div>
    </div>
  );
}
