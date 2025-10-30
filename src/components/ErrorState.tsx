export default function ErrorState({ message, retry }: { message?: string; retry?: () => void }) {
  return (
    <div className="p-4 bg-red-900/30 border border-red-600 rounded text-red-300 space-y-2">
      <p>Hiba: {message ?? 'Ismeretlen hiba'}</p>
      {retry && (
        <button
          onClick={retry}
          className="px-3 py-1 rounded bg-red-600 hover:bg-red-500 text-white text-sm"
        >
          Újrapróbálás
        </button>
      )}
    </div>
  );
}
